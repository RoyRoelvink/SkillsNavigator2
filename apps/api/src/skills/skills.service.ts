import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, SkillSource, SkillStatus } from "@prisma/client";
import { AuditLogService } from "../audit-log.service";
import { PrismaService } from "../prisma.service";
import { normalizeName } from "../shared/normalize";

type SkillInput = {
  name?: string;
  description?: string | null;
  categoryId?: string | null;
  source?: SkillSource;
  externalSource?: string | null;
  externalSourceId?: string | null;
  status?: SkillStatus;
};

@Injectable()
export class SkillsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLog: AuditLogService,
  ) {}

  async list(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.skill.findMany({
      where: { tenantId: resolvedTenantId },
      orderBy: { name: "asc" },
      include: {
        category: true,
        aliases: true,
        _count: {
          select: {
            profileRequirements: true,
            assessmentScores: true,
          },
        },
      },
    });
  }

  async create(input: SkillInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const name = input.name?.trim() ?? "";

    if (!name) {
      throw new BadRequestException("Naam is verplicht.");
    }

    const skill = await this.prisma.skill.create({
      data: {
        tenantId: resolvedTenantId,
        name,
        normalizedName: normalizeName(name),
        description: input.description?.trim() || null,
        categoryId: input.categoryId || null,
        source: input.source ?? SkillSource.manual,
        externalSource: input.externalSource?.trim() || null,
        externalSourceId: input.externalSourceId?.trim() || null,
        status: input.status ?? SkillStatus.active,
      },
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "create",
      entityType: "skill",
      entityId: skill.id,
      newValues: skill,
    });

    return skill;
  }

  async update(id: string, input: SkillInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    const existing = await this.prisma.skill.findFirstOrThrow({
      where: { id, tenantId: resolvedTenantId },
      select: { id: true },
    });

    const data: Prisma.SkillUpdateInput = {};
    if (input.name !== undefined) {
      const name = input.name.trim();
      if (!name) {
        throw new BadRequestException("Naam is verplicht.");
      }
      data.name = name;
      data.normalizedName = normalizeName(name);
    }
    if (input.description !== undefined) data.description = input.description?.trim() || null;
    if (input.source !== undefined) data.source = input.source;
    if (input.externalSource !== undefined) data.externalSource = input.externalSource?.trim() || null;
    if (input.externalSourceId !== undefined) {
      data.externalSourceId = input.externalSourceId?.trim() || null;
    }
    if (input.status !== undefined) data.status = input.status;
    if (input.categoryId !== undefined) {
      data.category = input.categoryId ? { connect: { id: input.categoryId } } : { disconnect: true };
    }

    const skill = await this.prisma.skill.update({
      where: { id },
      data,
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "update",
      entityType: "skill",
      entityId: skill.id,
      oldValues: existing,
      newValues: skill,
    });

    return skill;
  }

  async remove(id: string, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const existing = await this.prisma.skill.findFirst({
      where: { id, tenantId: resolvedTenantId },
      include: {
        _count: {
          select: {
            profileRequirements: true,
            assessmentScores: true,
          },
        },
      },
    });

    if (!existing) {
      throw new NotFoundException("Skill niet gevonden.");
    }

    if (existing._count.profileRequirements > 0 || existing._count.assessmentScores > 0) {
      const skill = await this.prisma.skill.update({
        where: { id },
        data: { status: SkillStatus.inactive },
      });

      await this.auditLog.write({
        tenantId: resolvedTenantId,
        action: "archive",
        entityType: "skill",
        entityId: id,
        oldValues: existing,
        newValues: skill,
      });

      return { deleted: false, archived: true };
    }

    await this.prisma.skill.delete({ where: { id } });
    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "delete",
      entityType: "skill",
      entityId: id,
      oldValues: existing,
    });

    return { deleted: true, archived: false };
  }
}
