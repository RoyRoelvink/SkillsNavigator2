import { BadRequestException, Injectable } from "@nestjs/common";
import { Prisma, RecordStatus } from "@prisma/client";
import { PrismaService } from "../prisma.service";

type TeamInput = {
  name?: string;
  description?: string | null;
  departmentId?: string | null;
  managerEmployeeId?: string | null;
  status?: RecordStatus;
};

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.team.findMany({
      where: { tenantId: resolvedTenantId },
      orderBy: { name: "asc" },
      include: {
        department: true,
        manager: true,
        _count: { select: { employees: true } },
      },
    });
  }

  async create(input: TeamInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const name = input.name?.trim();

    if (!name) {
      throw new BadRequestException("Teamnaam is verplicht.");
    }

    return this.prisma.team.create({
      data: {
        tenantId: resolvedTenantId,
        name,
        description: input.description?.trim() || null,
        departmentId: input.departmentId || null,
        managerEmployeeId: input.managerEmployeeId || null,
        status: input.status ?? RecordStatus.active,
      },
    });
  }

  async update(id: string, input: TeamInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    await this.prisma.team.findFirstOrThrow({
      where: { id, tenantId: resolvedTenantId },
      select: { id: true },
    });

    const data: Prisma.TeamUpdateInput = {};
    if (input.name !== undefined) {
      if (!input.name.trim()) {
        throw new BadRequestException("Teamnaam is verplicht.");
      }
      data.name = input.name.trim();
    }
    if (input.description !== undefined) data.description = input.description?.trim() || null;
    if (input.status !== undefined) data.status = input.status;
    if (input.departmentId !== undefined) {
      data.department = input.departmentId ? { connect: { id: input.departmentId } } : { disconnect: true };
    }
    if (input.managerEmployeeId !== undefined) {
      data.manager = input.managerEmployeeId ? { connect: { id: input.managerEmployeeId } } : { disconnect: true };
    }

    return this.prisma.team.update({
      where: { id },
      data,
    });
  }
}
