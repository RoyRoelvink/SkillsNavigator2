import { Injectable } from "@nestjs/common";
import { Prisma, RecordStatus } from "@prisma/client";
import { PrismaService } from "../prisma.service";

type DepartmentInput = {
  name?: string;
  description?: string | null;
  managerEmployeeId?: string | null;
  status?: RecordStatus;
};

@Injectable()
export class DepartmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.department.findMany({
      where: { tenantId: resolvedTenantId },
      orderBy: { name: "asc" },
      include: {
        manager: true,
        _count: { select: { employees: true } },
      },
    });
  }

  async create(input: DepartmentInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.department.create({
      data: {
        tenantId: resolvedTenantId,
        name: input.name?.trim() ?? "",
        description: input.description?.trim() || null,
        managerEmployeeId: input.managerEmployeeId || null,
        status: input.status ?? RecordStatus.active,
      },
    });
  }

  async update(id: string, input: DepartmentInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    await this.prisma.department.findFirstOrThrow({
      where: { id, tenantId: resolvedTenantId },
      select: { id: true },
    });

    const data: Prisma.DepartmentUpdateInput = {};
    if (input.name !== undefined) data.name = input.name.trim();
    if (input.description !== undefined) data.description = input.description?.trim() || null;
    if (input.status !== undefined) data.status = input.status;
    if (input.managerEmployeeId !== undefined) {
      data.manager = input.managerEmployeeId
        ? { connect: { id: input.managerEmployeeId } }
        : { disconnect: true };
    }

    return this.prisma.department.update({
      where: { id },
      data,
    });
  }
}
