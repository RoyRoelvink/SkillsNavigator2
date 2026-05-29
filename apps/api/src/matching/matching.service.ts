import { Injectable } from "@nestjs/common";
import { AssessmentStatus, EmployeeStatus, RequirementType } from "@prisma/client";
import { PrismaService } from "../prisma.service";

type RunMatchingInput = {
  skillProfileId?: string;
};

@Injectable()
export class MatchingService {
  constructor(private readonly prisma: PrismaService) {}

  async run(input: RunMatchingInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    const profile = await this.prisma.skillProfile.findFirstOrThrow({
      where: {
        id: input.skillProfileId ?? "",
        tenantId: resolvedTenantId,
      },
      include: {
        requirements: {
          include: { skill: true },
        },
      },
    });

    const employees = await this.prisma.employee.findMany({
      where: {
        tenantId: resolvedTenantId,
        status: EmployeeStatus.active,
      },
      include: {
        skillAssessments: {
          where: { status: AssessmentStatus.final },
          orderBy: { assessmentDate: "desc" },
          include: {
            scores: true,
          },
        },
      },
    });

    const results = employees.map((employee) => {
      const latestScoreBySkill = new Map<string, { currentLevel: number | null; growthPotential: number | null }>();

      for (const assessment of employee.skillAssessments) {
        for (const score of assessment.scores) {
          if (!latestScoreBySkill.has(score.skillId)) {
            latestScoreBySkill.set(score.skillId, {
              currentLevel: score.currentLevel,
              growthPotential: score.growthPotential,
            });
          }
        }
      }

      let weightedScore = 0;
      let maxWeightedScore = 0;
      const explanation = profile.requirements.map((requirement) => {
        const score = latestScoreBySkill.get(requirement.skillId);
        const multiplier = requirement.requirementType === RequirementType.required ? 1 : 0.5;
        const requiredLevel = requirement.requiredLevel || 1;
        const currentLevel = score?.currentLevel ?? 0;
        const ratio = Math.min(currentLevel / requiredLevel, 1);
        const weight = Number(requirement.weight);
        const contribution = ratio * weight * multiplier;
        const maxContribution = weight * multiplier;

        weightedScore += contribution;
        maxWeightedScore += maxContribution;

        return {
          skillId: requirement.skillId,
          skillName: requirement.skill.name,
          requirementType: requirement.requirementType,
          requiredLevel,
          currentLevel: score?.currentLevel ?? null,
          growthPotential: score?.growthPotential ?? null,
          status:
            currentLevel >= requiredLevel
              ? "met"
              : currentLevel > 0
                ? "partial"
                : "missing",
        };
      });

      const requiredSkillsTotal = profile.requirements.filter(
        (requirement) => requirement.requirementType === RequirementType.required,
      ).length;
      const requiredSkillsMet = explanation.filter(
        (item) => item.requirementType === RequirementType.required && item.status === "met",
      ).length;
      const desiredSkillsTotal = profile.requirements.filter(
        (requirement) => requirement.requirementType === RequirementType.desired,
      ).length;
      const desiredSkillsMet = explanation.filter(
        (item) => item.requirementType === RequirementType.desired && item.status === "met",
      ).length;
      const relevantScores = explanation
        .map((item) => item.currentLevel)
        .filter((value): value is number => typeof value === "number");

      return {
        employeeId: employee.id,
        employeeName: employee.displayName,
        matchScore: maxWeightedScore === 0 ? 0 : Math.round((weightedScore / maxWeightedScore) * 100),
        requiredSkillsTotal,
        requiredSkillsMet,
        desiredSkillsTotal,
        desiredSkillsMet,
        missingRequiredCount: explanation.filter(
          (item) => item.requirementType === RequirementType.required && item.status !== "met",
        ).length,
        averageCurrentLevel:
          relevantScores.length === 0
            ? null
            : Number((relevantScores.reduce((sum, value) => sum + value, 0) / relevantScores.length).toFixed(2)),
        explanation,
      };
    });

    return {
      skillProfile: {
        id: profile.id,
        name: profile.name,
      },
      results: results.sort((a, b) => b.matchScore - a.matchScore),
    };
  }
}
