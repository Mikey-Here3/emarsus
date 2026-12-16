import { prisma } from '@/lib/database/prisma';
import type { Prisma } from '@prisma/client';

export interface AuditEntryInput {
  actorId?: string | null;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  reason?: string | null;
  beforeJson?: Prisma.InputJsonValue;
  afterJson?: Prisma.InputJsonValue;
  ipAddress?: string | null;
}

/**
 * Append-only audit log writer (SRS NFR-017 / AT-15).
 */
export async function recordAuditLog(input: AuditEntryInput): Promise<void> {
  await prisma.auditLog.create({
    data: {
      actorId: input.actorId ?? null,
      actorRole: input.actorRole,
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId,
      reason: input.reason ?? null,
      beforeJson: input.beforeJson,
      afterJson: input.afterJson,
      ipAddress: input.ipAddress ?? null,
    },
  });
}
