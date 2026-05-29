import { Body, Controller, Get, Headers, Param, Patch, Post } from "@nestjs/common";
import { JobRolesService } from "./job-roles.service";

@Controller("job-roles")
export class JobRolesController {
  constructor(private readonly jobRoles: JobRolesService) {}

  @Get()
  list(@Headers("x-tenant-id") tenantId?: string) {
    return this.jobRoles.list(tenantId);
  }

  @Post()
  create(@Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.jobRoles.create(body as never, tenantId);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.jobRoles.update(id, body as never, tenantId);
  }
}
