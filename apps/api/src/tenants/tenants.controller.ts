import { Body, Controller, Delete, Get, Headers, Param, Post } from "@nestjs/common";
import { TenantsService } from "./tenants.service";

@Controller("tenants")
export class TenantsController {
  constructor(private readonly tenants: TenantsService) {}

  @Get()
  list() {
    return this.tenants.list();
  }

  @Get("current")
  current(@Headers("x-tenant-id") tenantId?: string) {
    return this.tenants.current(tenantId);
  }

  @Post()
  create(@Body() body: unknown) {
    return this.tenants.create(body as never);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.tenants.remove(id);
  }
}
