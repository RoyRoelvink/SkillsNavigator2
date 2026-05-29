import { Body, Controller, Delete, Get, Headers, Param, Patch, Post } from "@nestjs/common";
import { EmployeeImportService } from "./employee-import.service";
import { EmployeesService } from "./employees.service";

@Controller("employees")
export class EmployeesController {
  constructor(
    private readonly employees: EmployeesService,
    private readonly imports: EmployeeImportService,
  ) {}

  @Get()
  list(@Headers("x-tenant-id") tenantId?: string) {
    return this.employees.list(tenantId);
  }

  @Get(":id")
  get(@Param("id") id: string, @Headers("x-tenant-id") tenantId?: string) {
    return this.employees.get(id, tenantId);
  }

  @Post()
  create(@Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.employees.create(body as never, tenantId);
  }

  @Post("import/preview")
  importPreview(@Body() body: { rows: Array<Record<string, string | number | null>> }) {
    return this.imports.preview(body.rows);
  }

  @Post("import/commit")
  importCommit(
    @Body() body: { rows: Array<Record<string, string | number | null>>; mapping: Record<string, string> },
    @Headers("x-tenant-id") tenantId?: string,
  ) {
    return this.imports.commit(body, tenantId);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.employees.update(id, body as never, tenantId);
  }

  @Post(":id/deactivate")
  deactivate(@Param("id") id: string, @Headers("x-tenant-id") tenantId?: string) {
    return this.employees.deactivate(id, tenantId);
  }

  @Post("bulk-delete")
  bulkRemove(@Body() body: { mode?: "inactive" | "all" }, @Headers("x-tenant-id") tenantId?: string) {
    return this.employees.bulkRemove(body, tenantId);
  }

  @Delete(":id")
  remove(@Param("id") id: string, @Headers("x-tenant-id") tenantId?: string) {
    return this.employees.remove(id, tenantId);
  }
}
