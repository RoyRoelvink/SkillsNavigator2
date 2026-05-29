import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { EmployeeStatus, Prisma } from "@prisma/client";
import { AuditLogService } from "../audit-log.service";
import { PrismaService } from "../prisma.service";

type EmployeeInput = {
  displayName?: string;
  email?: string | null;
  employeeNumber?: string | null;
  externalKey?: string | null;
  jobRoleId?: string | null;
  departmentId?: string | null;
  teamId?: string | null;
  managerEmployeeId?: string | null;
  fte?: number | null;
  weeklyHours?: number | null;
  status?: EmployeeStatus;
};

@Injectable()
export class EmployeesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLog: AuditLogService,
  ) {}

  async list(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.employee.findMany({
      where: { tenantId: resolvedTenantId },
      orderBy: { displayName: "asc" },
      include: {
        department: true,
        team: true,
        jobRole: true,
        manager: true,
      },
    });
  }

  async get(id: string, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.employee.findFirstOrThrow({
      where: { id, tenantId: resolvedTenantId },
      include: {
        department: true,
        team: true,
        jobRole: true,
        manager: true,
        skillAssessments: {
          orderBy: { assessmentDate: "desc" },
          take: 5,
        },
        talentReviews: {
          orderBy: { reviewDate: "desc" },
          take: 5,
        },
      },
    });
  }

  async create(input: EmployeeInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const displayName = input.displayName?.trim();

    if (!displayName) {
      throw new BadRequestException("Naam is verplicht.");
    }

    const employee = await this.prisma.employee.create({
      data: {
        tenantId: resolvedTenantId,
        displayName,
        email: input.email?.trim() || null,
        employeeNumber: input.employeeNumber?.trim() || null,
        externalKey: input.externalKey?.trim() || null,
        jobRoleId: input.jobRoleId || null,
        departmentId: input.departmentId || null,
        teamId: input.teamId || null,
        managerEmployeeId: input.managerEmployeeId || null,
        fte: input.fte ?? null,
        weeklyHours: input.weeklyHours ?? null,
        status: input.status ?? EmployeeStatus.active,
      },
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "create",
      entityType: "employee",
      entityId: employee.id,
      newValues: employee,
    });

    return employee;
  }

  async update(id: string, input: EmployeeInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const existing = await this.get(id, resolvedTenantId);

    const data: Prisma.EmployeeUpdateInput = {};

    if (input.displayName !== undefined) data.displayName = input.displayName.trim();
    if (input.email !== undefined) data.email = input.email?.trim() || null;
    if (input.employeeNumber !== undefined) data.employeeNumber = input.employeeNumber?.trim() || null;
    if (input.externalKey !== undefined) data.externalKey = input.externalKey?.trim() || null;
    if (input.fte !== undefined) data.fte = input.fte;
    if (input.weeklyHours !== undefined) data.weeklyHours = input.weeklyHours;
    if (input.status !== undefined) data.status = input.status;
    if (input.jobRoleId !== undefined) {
      data.jobRole = input.jobRoleId ? { connect: { id: input.jobRoleId } } : { disconnect: true };
    }
    if (input.departmentId !== undefined) {
      data.department = input.departmentId
        ? { connect: { id: input.departmentId } }
        : { disconnect: true };
    }
    if (input.teamId !== undefined) {
      data.team = input.teamId ? { connect: { id: input.teamId } } : { disconnect: true };
    }
    if (input.managerEmployeeId !== undefined) {
      data.manager = input.managerEmployeeId
        ? { connect: { id: input.managerEmployeeId } }
        : { disconnect: true };
    }

    if (input.displayName !== undefined && !input.displayName.trim()) {
      throw new BadRequestException("Naam is verplicht.");
    }

    const employee = await this.prisma.employee.update({
      where: { id },
      data,
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "update",
      entityType: "employee",
      entityId: employee.id,
      oldValues: existing,
      newValues: employee,
    });

    return employee;
  }

  async deactivate(id: string, tenantId?: string) {
    return this.update(id, { status: EmployeeStatus.inactive }, tenantId);
  }

  async remove(id: string, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const existing = await this.prisma.employee.findFirst({
      where: { id, tenantId: resolvedTenantId },
      include: {
        skillAssessments: { include: { scores: true } },
        talentReviews: true,
        matchResults: true,
      },
    });

    if (!existing) {
      throw new NotFoundException("Medewerker niet gevonden.");
    }

    await this.prisma.$transaction(async (tx) => {
      for (const assessment of existing.skillAssessments) {
        await tx.skillAssessmentScore.deleteMany({ where: { skillAssessmentId: assessment.id } });
      }
      await tx.skillAssessment.deleteMany({ where: { employeeId: id } });
      await tx.talentReview.deleteMany({ where: { employeeId: id } });
      await tx.matchResult.deleteMany({ where: { employeeId: id } });
      await tx.department.updateMany({
        where: { managerEmployeeId: id },
        data: { managerEmployeeId: null },
      });
      await tx.team.updateMany({
        where: { managerEmployeeId: id },
        data: { managerEmployeeId: null },
      });
      await tx.employee.updateMany({
        where: { managerEmployeeId: id },
        data: { managerEmployeeId: null },
      });
      await tx.employee.delete({ where: { id } });
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "delete",
      entityType: "employee",
      entityId: id,
      oldValues: existing,
    });

    return { deleted: true };
  }

  async bulkRemove(input: { mode?: "inactive" | "all" }, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const mode = input.mode === "all" ? "all" : "inactive";
    const employees = await this.prisma.employee.findMany({
      where: {
        tenantId: resolvedTenantId,
        ...(mode === "inactive" ? { status: EmployeeStatus.inactive } : {}),
      },
      select: { id: true },
    });

    for (const employee of employees) {
      await this.remove(employee.id, resolvedTenantId);
    }

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "bulk_delete",
      entityType: "employee",
      entityId: "bulk",
      newValues: { mode, deleted: employees.length },
    });

    return { deleted: employees.length, mode };
  }
}
