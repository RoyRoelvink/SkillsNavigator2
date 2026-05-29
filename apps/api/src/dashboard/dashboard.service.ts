import { Injectable } from "@nestjs/common";
import { AssessmentStatus, EmployeeStatus, SkillProfileStatus } from "@prisma/client";
import { PrismaService } from "../prisma.service";

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async summary(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    const [activeEmployees, skills, activeSkillProfiles, openAssessments] = await Promise.all([
      this.prisma.employee.count({
        where: {
          tenantId: resolvedTenantId,
          status: EmployeeStatus.active,
        },
      }),
      this.prisma.skill.count({
        where: { tenantId: resolvedTenantId },
      }),
      this.prisma.skillProfile.count({
        where: {
          tenantId: resolvedTenantId,
          status: SkillProfileStatus.active,
        },
      }),
      this.prisma.skillAssessment.count({
        where: {
          tenantId: resolvedTenantId,
          status: AssessmentStatus.draft,
        },
      }),
    ]);

    return {
      activeEmployees,
      skills,
      activeSkillProfiles,
      openAssessments,
    };
  }
}
