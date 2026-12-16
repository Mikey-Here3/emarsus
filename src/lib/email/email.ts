import { prisma } from '@/lib/database/prisma';
import { logger } from '@/lib/utilities/logger';
import type { Prisma } from '@prisma/client';

export interface EmailMessageInput {
  toEmail: string;
  template: string;
  subject: string;
  payload: Prisma.InputJsonValue;
}

/**
 * Queued transactional email service backed by EmailLog (SRS FR-039 / FR-040 / AT-13).
 * Uses structured console delivery in local dev; SMTP/Resend adapter plugs in for staging/prod.
 */
export async function queueAndSendEmail(input: EmailMessageInput): Promise<{ id: string; status: 'SENT' | 'FAILED' }> {
  const record = await prisma.emailLog.create({
    data: {
      toEmail: input.toEmail,
      template: input.template,
      subject: input.subject,
      payloadJson: input.payload,
      status: 'QUEUED',
      attempts: 0,
    },
  });

  try {
    const provider = process.env.EMAIL_PROVIDER ?? 'console';
    if (provider === 'console') {
      logger.info('Transactional email delivered (console adapter)', {
        emailLogId: record.id,
        toEmail: input.toEmail,
        template: input.template,
        subject: input.subject,
      });
    } else {
      throw new Error(`Email provider "${provider}" is not yet configured with credentials.`);
    }

    await prisma.emailLog.update({
      where: { id: record.id },
      data: { status: 'SENT', attempts: 1, sentAt: new Date() },
    });
    return { id: record.id, status: 'SENT' };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown email transport error';
    await prisma.emailLog.update({
      where: { id: record.id },
      data: { status: 'FAILED', attempts: 1, lastError: message },
    });
    logger.error('Transactional email delivery failed', { emailLogId: record.id, error: message });
    return { id: record.id, status: 'FAILED' };
  }
}
