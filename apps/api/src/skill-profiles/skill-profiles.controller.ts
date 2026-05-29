import { Body, Controller, Delete, Get, Headers, Param, Patch, Post } from "@nestjs/common";
import { SkillProfilesService } from "./skill-profiles.service";

@Controller("skill-profiles")
export class SkillProfilesController {
  constructor(private readonly skillProfiles: SkillProfilesService) {}

  @Get()
  list(@Headers("x-tenant-id") tenantId?: string) {
    return this.skillProfiles.list(tenantId);
  }

  @Get(":id")
  get(@Param("id") id: string, @Headers("x-tenant-id") tenantId?: string) {
    return this.skillProfiles.get(id, tenantId);
  }

  @Post()
  create(@Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.skillProfiles.create(body as never, tenantId);
  }

  @Post(":id/requirements")
  addRequirement(
    @Param("id") id: string,
    @Body() body: unknown,
    @Headers("x-tenant-id") tenantId?: string,
  ) {
    return this.skillProfiles.addRequirement(id, body as never, tenantId);
  }

  @Delete(":id/requirements/:requirementId")
  removeRequirement(
    @Param("id") id: string,
    @Param("requirementId") requirementId: string,
    @Headers("x-tenant-id") tenantId?: string,
  ) {
    return this.skillProfiles.removeRequirement(id, requirementId, tenantId);
  }

  @Patch(":id/requirements/:requirementId")
  updateRequirement(
    @Param("id") id: string,
    @Param("requirementId") requirementId: string,
    @Body() body: unknown,
    @Headers("x-tenant-id") tenantId?: string,
  ) {
    return this.skillProfiles.updateRequirement(id, requirementId, body as never, tenantId);
  }

  @Post(":id/activate")
  activate(@Param("id") id: string, @Headers("x-tenant-id") tenantId?: string) {
    return this.skillProfiles.activate(id, tenantId);
  }

  @Delete(":id")
  remove(@Param("id") id: string, @Headers("x-tenant-id") tenantId?: string) {
    return this.skillProfiles.remove(id, tenantId);
  }
}
