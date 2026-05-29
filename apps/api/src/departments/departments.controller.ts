import { Body, Controller, Get, Headers, Param, Patch, Post } from "@nestjs/common";
import { DepartmentsService } from "./departments.service";

@Controller("departments")
export class DepartmentsController {
  constructor(private readonly departments: DepartmentsService) {}

  @Get()
  list(@Headers("x-tenant-id") tenantId?: string) {
    return this.departments.list(tenantId);
  }

  @Post()
  create(@Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.departments.create(body as never, tenantId);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.departments.update(id, body as never, tenantId);
  }
}
