import { Injectable } from "@nestjs/common";
import { PrismaService } from "./prisma.service";

type AuditEntryInput = {
  tenantId: string;
  action: string;
  entityType: string;
  entityId: string;
  oldValues?: unknown;
  newValues?: unknown;
};

@Injectable()
export class AuditLogService {
  constructor(private readonly prisma: PrismaService) {}

  write(input: AuditEntryInput) {
    return this.prisma.auditLog.create({
      data: {
        tenantId: input.tenantId,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId,
        oldValuesJson: input.oldValues as never,
        newValuesJson: input.newValues as never,
      },
    });
  }
}
