import { Body, Controller, Delete, Get, Headers, Param, Patch, Post } from "@nestjs/common";
import { AiService } from "../ai/ai.service";
import { SkillsService } from "./skills.service";

@Controller("skills")
export class SkillsController {
  constructor(
    private readonly skills: SkillsService,
    private readonly ai: AiService,
  ) {}

  @Get()
  list(@Headers("x-tenant-id") tenantId?: string) {
    return this.skills.list(tenantId);
  }

  @Post()
  create(@Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.skills.create(body as never, tenantId);
  }

  @Post("suggest")
  suggest(@Body() body: { context?: string; desiredCount?: number }) {
    return this.ai.suggestSkills(body.context ?? "", body.desiredCount ?? 15);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.skills.update(id, body as never, tenantId);
  }

  @Delete(":id")
  remove(@Param("id") id: string, @Headers("x-tenant-id") tenantId?: string) {
    return this.skills.remove(id, tenantId);
  }
}
