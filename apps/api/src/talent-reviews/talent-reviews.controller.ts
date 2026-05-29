import { Body, Controller, Get, Headers, Post } from "@nestjs/common";
import { TalentReviewsService } from "./talent-reviews.service";

@Controller("talent-reviews")
export class TalentReviewsController {
  constructor(private readonly talentReviews: TalentReviewsService) {}

  @Get()
  list(@Headers("x-tenant-id") tenantId?: string) {
    return this.talentReviews.list(tenantId);
  }

  @Post()
  create(@Body() body: unknown, @Headers("x-tenant-id") tenantId?: string) {
    return this.talentReviews.create(body as never, tenantId);
  }
}
