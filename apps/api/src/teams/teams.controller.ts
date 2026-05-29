import { Body, Controller, Get, Headers, Param, Patch, Post } from "@nestjs/common";
import { TeamsService } from "./teams.service";

@Controller("teams")
export class TeamsController {
  constructor(private readonly teams: TeamsService) {}

  @Get()
  list(@Headers("x-tenant-id") tenantId?: string) {
    return this.teams.list(tenantId);
  }

  @Post()
  create(@Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.teams.create(body as never, tenantId);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.teams.update(id, body as never, tenantId);
  }
}
