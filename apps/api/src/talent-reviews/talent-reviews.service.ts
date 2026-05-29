import { Injectable } from "@nestjs/common";
import { AssessmentStatus } from "@prisma/client";
import { PrismaService } from "../prisma.service";

type CreateTalentReviewInput = {
  employeeId?: string;
  reviewDate?: string;
  cycleName?: string | null;
  performanceScore?: number | null;
  potentialScore?: number | null;
  notes?: string | null;
};

@Injectable()
export class TalentReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.talentReview.findMany({
      where: { tenantId: resolvedTenantId },
      orderBy: { reviewDate: "desc" },
      include: {
        employee: true,
      },
    });
  }

  async create(input: CreateTalentReviewInput, tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.talentReview.create({
      data: {
        tenantId: resolvedTenantId,
        employeeId: input.employeeId ?? "",
        reviewDate: input.reviewDate ? new Date(input.reviewDate) : new Date(),
        cycleName: input.cycleName?.trim() || null,
        performanceScore: input.performanceScore ?? null,
        potentialScore: input.potentialScore ?? null,
        notes: input.notes?.trim() || null,
        status: AssessmentStatus.final,
        finalizedAt: new Date(),
      },
      include: {
        employee: true,
      },
    });
  }
}
