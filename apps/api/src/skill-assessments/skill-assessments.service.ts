import { Injectable } from "@nestjs/common";
import { AssessmentBasisType, AssessmentStatus } from "@prisma/client";
import { PrismaService } from "../prisma.service";

type CreateAssessmentInput = {
  employeeId?: string;
  skillProfileId?: string;
  assessmentDate?: string;
  scores?: Array<{
    skillId: string;
    requiredLevelSnapshot?: number | null;
    currentLevel?: number | null;
    growthPotential?: number | null;
    notes?: string | null;
  }>;
};

type AddAssessmentScoresInput = {
  scores?: Array<{
    skillId: string;
    requiredLevelSnapshot?: number | null;
    currentLevel?: number | null;
    growthPotential?: number | null;
    notes?: string | null;
  }>;
};

type UpdateAssessmentInput = {
  assessmentDate?: string;
  notes?: string | null;
  status?: AssessmentStatus;
  scores?: Array<{
    id?: string;
    skillId: string;
    requiredLevelSnapshot?: number | null;
    currentLevel?: number | null;
    growthPotential?: number | null;
    notes?: string | null;
  }>;
};

@Injectable()
export class SkillAssessmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.skillAssessment.findMany({
      where: { tenantId: resolvedTenantId },
      orderBy: { assessmentDate: "desc" },
      include: {
        employee: {
          include: {
            department: true,
            jobRole: true,
            team: true,
          },
        },
        skillProfile: true,
        scores: {
          include: {
            skill: true,
          },
        },
      },
    });
  }

  async get(id: string, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.skillAssessment.findFirstOrThrow({
      where: { id, tenantId: resolvedTenantId },
      include: {
        employee: {
          include: {
            department: true,
            jobRole: true,
            team: true,
          },
        },
        skillProfile: {
          include: {
            requirements: {
              include: {
                skill: true,
              },
              orderBy: {
                sortOrder: "asc",
              },
            },
          },
        },
        scores: {
          include: {
            skill: true,
          },
          orderBy: {
            skill: {
              name: "asc",
            },
          },
        },
      },
    });
  }

  async create(input: CreateAssessmentInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    const profile = await this.prisma.skillProfile.findFirstOrThrow({
      where: {
        id: input.skillProfileId,
        tenantId: resolvedTenantId,
      },
    });

    return this.prisma.skillAssessment.create({
      data: {
        tenantId: resolvedTenantId,
        employeeId: input.employeeId ?? "",
        skillProfileId: profile.id,
        basisType: profile.targetType as AssessmentBasisType,
        basisId: profile.targetId,
        assessmentDate: input.assessmentDate ? new Date(input.assessmentDate) : new Date(),
        status: AssessmentStatus.final,
        finalizedAt: new Date(),
        scores: {
          create: (input.scores ?? []).map((score) => ({
            tenantId: resolvedTenantId,
            skillId: score.skillId,
            requiredLevelSnapshot: score.requiredLevelSnapshot ?? null,
            currentLevel: score.currentLevel ?? null,
            growthPotential: score.growthPotential ?? null,
            notes: score.notes?.trim() || null,
          })),
        },
      },
      include: {
        employee: true,
        skillProfile: true,
        scores: {
          include: {
            skill: true,
          },
        },
      },
    });
  }

  async addScores(id: string, input: AddAssessmentScoresInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    const assessment = await this.prisma.skillAssessment.findFirstOrThrow({
      where: { id, tenantId: resolvedTenantId },
      include: {
        scores: {
          select: {
            skillId: true,
          },
        },
      },
    });
    const existingSkillIds = new Set(assessment.scores.map((score) => score.skillId));
    const newScores = (input.scores ?? []).filter((score) => !existingSkillIds.has(score.skillId));

    if (newScores.length > 0) {
      await this.prisma.skillAssessmentScore.createMany({
        data: newScores.map((score) => ({
          tenantId: resolvedTenantId,
          skillAssessmentId: id,
          skillId: score.skillId,
          requiredLevelSnapshot: score.requiredLevelSnapshot ?? null,
          currentLevel: score.currentLevel ?? null,
          growthPotential: score.growthPotential ?? null,
          notes: score.notes?.trim() || null,
        })),
      });
    }

    return this.get(id, resolvedTenantId);
  }

  async update(id: string, input: UpdateAssessmentInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    await this.prisma.skillAssessment.findFirstOrThrow({ where: { id, tenantId: resolvedTenantId } });

    await this.prisma.$transaction(async (tx) => {
      await tx.skillAssessment.update({
        where: { id },
        data: {
          assessmentDate: input.assessmentDate ? new Date(input.assessmentDate) : undefined,
          notes: input.notes !== undefined ? input.notes?.trim() || null : undefined,
          status: input.status ?? undefined,
        },
      });

      for (const score of input.scores ?? []) {
        if (score.currentLevel !== null && score.currentLevel !== undefined && (score.currentLevel < 1 || score.currentLevel > 5)) {
          throw new Error("Scores moeten tussen 1 en 5 liggen.");
        }
        await tx.skillAssessmentScore.upsert({
          where: {
            skillAssessmentId_skillId: {
              skillAssessmentId: id,
              skillId: score.skillId,
            },
          },
          update: {
            requiredLevelSnapshot: score.requiredLevelSnapshot ?? null,
            currentLevel: score.currentLevel ?? null,
            growthPotential: score.growthPotential ?? null,
            notes: score.notes?.trim() || null,
          },
          create: {
            tenantId: resolvedTenantId,
            skillAssessmentId: id,
            skillId: score.skillId,
            requiredLevelSnapshot: score.requiredLevelSnapshot ?? null,
            currentLevel: score.currentLevel ?? null,
            growthPotential: score.growthPotential ?? null,
            notes: score.notes?.trim() || null,
          },
        });
      }
    });

    return this.get(id, resolvedTenantId);
  }

  async remove(id: string, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);
    await this.prisma.skillAssessment.findFirstOrThrow({ where: { id, tenantId: resolvedTenantId } });

    await this.prisma.$transaction(async (tx) => {
      await tx.skillAssessmentScore.deleteMany({ where: { skillAssessmentId: id } });
      await tx.skillAssessment.delete({ where: { id } });
    });

    return { deleted: true };
  }
}
