import { Module } from "@nestjs/common";
import { DepartmentsController } from "./departments/departments.controller";
import { DepartmentsService } from "./departments/departments.service";
import { AiService } from "./ai/ai.service";
import { DashboardController } from "./dashboard/dashboard.controller";
import { DashboardService } from "./dashboard/dashboard.service";
import { EmployeesController } from "./employees/employees.controller";
import { EmployeeImportService } from "./employees/employee-import.service";
import { EmployeesService } from "./employees/employees.service";
import { AuditLogService } from "./audit-log.service";
import { HealthController } from "./health.controller";
import { JobRolesController } from "./job-roles/job-roles.controller";
import { JobRolesService } from "./job-roles/job-roles.service";
import { MatchingController } from "./matching/matching.controller";
import { MatchingService } from "./matching/matching.service";
import { PrismaService } from "./prisma.service";
import { SkillProfilesController } from "./skill-profiles/skill-profiles.controller";
import { SkillProfilesService } from "./skill-profiles/skill-profiles.service";
import { SkillAssessmentsController } from "./skill-assessments/skill-assessments.controller";
import { SkillAssessmentsService } from "./skill-assessments/skill-assessments.service";
import { SkillsController } from "./skills/skills.controller";
import { SkillsService } from "./skills/skills.service";
import { TalentReviewsController } from "./talent-reviews/talent-reviews.controller";
import { TalentReviewsService } from "./talent-reviews/talent-reviews.service";
import { TeamsController } from "./teams/teams.controller";
import { TeamsService } from "./teams/teams.service";
import { TenantsController } from "./tenants/tenants.controller";
import { TenantsService } from "./tenants/tenants.service";

@Module({
  controllers: [
    HealthController,
    DashboardController,
    EmployeesController,
    DepartmentsController,
    JobRolesController,
    MatchingController,
    SkillsController,
    SkillProfilesController,
    SkillAssessmentsController,
    TalentReviewsController,
    TeamsController,
    TenantsController,
  ],
  providers: [
    PrismaService,
    AuditLogService,
    AiService,
    DashboardService,
    EmployeeImportService,
    EmployeesService,
    DepartmentsService,
    JobRolesService,
    MatchingService,
    SkillsService,
    SkillProfilesService,
    SkillAssessmentsService,
    TalentReviewsService,
    TeamsService,
    TenantsService,
  ],
})
export class AppModule {}
