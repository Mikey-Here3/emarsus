import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/database/prisma';
import { hashToken } from '@/lib/security/session';
import { AppError, toErrorResponse } from '@/lib/validation/errors';

const verifySchema = z.object({ token: z.string().min(16) });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = verifySchema.parse(body);
    const tokenHash = hashToken(parsed.token);

    const record = await prisma.verificationToken.findUnique({ where: { tokenHash } });
    if (
      !record ||
      record.type !== 'EMAIL_VERIFY' ||
      record.usedAt ||
      record.expiresAt <= new Date()
    ) {
      throw new AppError('VALIDATION_ERROR', 400, 'Verification link is invalid or has expired.');
    }

    await prisma.$transaction([
      prisma.user.update({ where: { id: record.userId }, data: { emailVerifiedAt: new Date() } }),
      prisma.verificationToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
    ]);

    return NextResponse.json({ verified: true });
  } catch (err) {
    return toErrorResponse(err);
  }
}
