import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  async resolveTenantId(tenantId?: string, tenantSlug = "demo") {
    if (tenantId) {
      return tenantId;
    }

    const tenant = await this.tenant.findUnique({
      where: { slug: tenantSlug },
      select: { id: true },
    });

    if (!tenant) {
      throw new Error(`Tenant '${tenantSlug}' bestaat niet. Draai eerst de seeddata.`);
    }

    return tenant.id;
  }
}
