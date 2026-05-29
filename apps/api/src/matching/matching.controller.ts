import { Body, Controller, Headers, Post } from "@nestjs/common";
import { MatchingService } from "./matching.service";

@Controller("matching")
export class MatchingController {
  constructor(private readonly matching: MatchingService) {}

  @Post("run")
  run(@Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.matching.run(body as never, tenantId);
  }
}
