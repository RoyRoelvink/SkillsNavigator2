import { Injectable } from "@nestjs/common";
import { Prisma, RecordStatus } from "@prisma/client";
import { PrismaService } from "../prisma.service";

type JobRoleInput = {
  name?: string;
  description?: string | null;
  status?: RecordStatus;
};

@Injectable()
export class JobRolesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.jobRole.findMany({
      where: { tenantId: resolvedTenantId },
      orderBy: { name: "asc" },
      include: {
        _count: { select: { employees: true } },
      },
    });
  }

  async create(input: JobRoleInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.jobRole.create({
      data: {
        tenantId: resolvedTenantId,
        name: input.name?.trim() ?? "",
        description: input.description?.trim() || null,
        status: input.status ?? RecordStatus.active,
      },
    });
  }

  async update(id: string, input: JobRoleInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    await this.prisma.jobRole.findFirstOrThrow({
      where: { id, tenantId: resolvedTenantId },
      select: { id: true },
    });

    const data: Prisma.JobRoleUpdateInput = {};
    if (input.name !== undefined) data.name = input.name.trim();
    if (input.description !== undefined) data.description = input.description?.trim() || null;
    if (input.status !== undefined) data.status = input.status;

    return this.prisma.jobRole.update({
      where: { id },
      data,
    });
  }
}
