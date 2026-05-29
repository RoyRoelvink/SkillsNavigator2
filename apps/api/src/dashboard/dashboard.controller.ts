import { Controller, Get, Headers } from "@nestjs/common";
import { DashboardService } from "./dashboard.service";

@Controller("dashboard")
export class DashboardController {
  constructor(private readonly dashboard: DashboardService) {}

  @Get("summary")
  summary(@Headers("x-tenant-id") tenantId?: string) {
    return this.dashboard.summary(tenantId);
  }
}
