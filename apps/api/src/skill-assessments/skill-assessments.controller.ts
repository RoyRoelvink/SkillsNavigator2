import { Body, Controller, Delete, Get, Headers, Param, Patch, Post } from "@nestjs/common";
import { SkillAssessmentsService } from "./skill-assessments.service";

@Controller("skill-assessments")
export class SkillAssessmentsController {
  constructor(private readonly skillAssessments: SkillAssessmentsService) {}

  @Get()
  list(@Headers("x-tenant-id") tenantId?: string) {
    return this.skillAssessments.list(tenantId);
  }

  @Get(":id")
  get(@Param("id") id: string, @Headers("x-tenant-id") tenantId?: string) {
    return this.skillAssessments.get(id, tenantId);
  }

  @Post()
  create(@Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.skillAssessments.create(body as never, tenantId);
  }

  @Post(":id/scores")
  addScores(
    @Param("id") id: string,
    @Body() body: unknown,
    @Headers("x-tenant-id") tenantId?: string,
  ) {
    return this.skillAssessments.addScores(id, body as never, tenantId);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.skillAssessments.update(id, body as never, tenantId);
  }

  @Delete(":id")
  remove(@Param("id") id: string, @Headers("x-tenant-id") tenantId?: string) {
    return this.skillAssessments.remove(id, tenantId);
  }
}
