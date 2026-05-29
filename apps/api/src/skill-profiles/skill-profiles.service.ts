import { BadRequestException, Injectable } from "@nestjs/common";
import {
  RequirementSource,
  RequirementType,
  SkillProfileStatus,
  SkillProfileTargetType,
} from "@prisma/client";
import { AuditLogService } from "../audit-log.service";
import { PrismaService } from "../prisma.service";

type SkillProfileInput = {
  targetType?: SkillProfileTargetType;
  targetId?: string;
  name?: string;
  description?: string | null;
};

type RequirementInput = {
  skillId?: string;
  requiredLevel?: number;
  weight?: number;
  requirementType?: RequirementType;
  source?: RequirementSource;
};

type RequirementUpdateInput = {
  requiredLevel?: number;
  weight?: number;
  requirementType?: RequirementType;
};

@Injectable()
export class SkillProfilesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLog: AuditLogService,
  ) {}

  async list(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.skillProfile.findMany({
      where: { tenantId: resolvedTenantId },
      orderBy: { updatedAt: "desc" },
      include: {
        requirements: {
          include: { skill: true },
        },
      },
    });
  }

  async get(id: string, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.skillProfile.findFirstOrThrow({
      where: { id, tenantId: resolvedTenantId },
      include: {
        requirements: {
          include: { skill: true },
          orderBy: { sortOrder: "asc" },
        },
      },
    });
  }

  async create(input: SkillProfileInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const name = input.name?.trim() ?? "";

    if (!name || !input.targetId) {
      throw new BadRequestException("Naam en doel zijn verplicht.");
    }

    const profile = await this.prisma.skillProfile.create({
      data: {
        tenantId: resolvedTenantId,
        targetType: input.targetType ?? SkillProfileTargetType.job_role,
        targetId: input.targetId ?? "",
        name,
        description: input.description?.trim() || null,
        status: SkillProfileStatus.draft,
      },
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "create",
      entityType: "skill_profile",
      entityId: profile.id,
      newValues: profile,
    });

    return profile;
  }

  async addRequirement(id: string, input: RequirementInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    await this.get(id, resolvedTenantId);

    if (!input.skillId) {
      throw new BadRequestException("Skill is verplicht.");
    }
    if (input.requiredLevel !== undefined && (input.requiredLevel < 1 || input.requiredLevel > 5)) {
      throw new BadRequestException("Gewenst niveau moet tussen 1 en 5 liggen.");
    }

    const requirement = await this.prisma.skillProfileRequirement.create({
      data: {
        tenantId: resolvedTenantId,
        skillProfileId: id,
        skillId: input.skillId ?? "",
        requiredLevel: input.requiredLevel ?? 3,
        weight: input.weight ?? 1,
        requirementType: input.requirementType ?? RequirementType.required,
        source: input.source ?? RequirementSource.manual,
      },
      include: {
        skill: true,
      },
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "add_requirement",
      entityType: "skill_profile",
      entityId: id,
      newValues: requirement,
    });

    return requirement;
  }

  async removeRequirement(id: string, requirementId: string, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    await this.get(id, resolvedTenantId);

    const existing = await this.prisma.skillProfileRequirement.findFirstOrThrow({
      where: {
        id: requirementId,
        tenantId: resolvedTenantId,
        skillProfileId: id,
      },
      include: {
        skill: true,
      },
    });

    await this.prisma.skillProfileRequirement.delete({
      where: { id: requirementId },
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "remove_requirement",
      entityType: "skill_profile",
      entityId: id,
      oldValues: existing,
    });

    return existing;
  }

  async updateRequirement(id: string, requirementId: string, input: RequirementUpdateInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    await this.get(id, resolvedTenantId);

    if (input.requiredLevel !== undefined && (input.requiredLevel < 1 || input.requiredLevel > 5)) {
      throw new BadRequestException("Gewenst niveau moet tussen 1 en 5 liggen.");
    }
    if (input.weight !== undefined && (input.weight < 0 || input.weight > 10)) {
      throw new BadRequestException("Weging moet tussen 0 en 10 liggen.");
    }

    const requirement = await this.prisma.skillProfileRequirement.update({
      where: { id: requirementId },
      data: {
        requiredLevel: input.requiredLevel ?? undefined,
        weight: input.weight ?? undefined,
        requirementType: input.requirementType ?? undefined,
      },
      include: { skill: true },
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "update_requirement",
      entityType: "skill_profile",
      entityId: id,
      newValues: requirement,
    });

    return requirement;
  }

  async activate(id: string, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    await this.get(id, resolvedTenantId);

    const profile = await this.prisma.skillProfile.update({
      where: { id },
      data: {
        status: SkillProfileStatus.active,
        activatedAt: new Date(),
      },
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "activate",
      entityType: "skill_profile",
      entityId: profile.id,
      newValues: profile,
    });

    return profile;
  }

  async remove(id: string, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    const existing = await this.get(id, resolvedTenantId);

    await this.prisma.$transaction(async (tx) => {
      await tx.skillProfileRequirement.deleteMany({ where: { skillProfileId: id } });
      await tx.skillAssessment.updateMany({
        where: { skillProfileId: id },
        data: { status: "archived" },
      });
      await tx.skillProfile.update({
        where: { id },
        data: { status: SkillProfileStatus.archived },
      });
    });

    await this.auditLog.write({
      tenantId: resolvedTenantId,
      action: "archive",
      entityType: "skill_profile",
      entityId: id,
      oldValues: existing,
    });

    return { archived: true };
  }
}
