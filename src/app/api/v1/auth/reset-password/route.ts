import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database/prisma';
import { hashPassword } from '@/lib/security/password';
import { hashToken, revokeAllUserSessions } from '@/lib/security/session';
import { AppError, toErrorResponse } from '@/lib/validation/errors';
import { resetPasswordSchema } from '@/modules/auth/schemas';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = resetPasswordSchema.parse(body);
    const tokenHash = hashToken(parsed.token);

    const record = await prisma.verificationToken.findUnique({ where: { tokenHash } });
    if (
      !record ||
      record.type !== 'PASSWORD_RESET' ||
      record.usedAt ||
      record.expiresAt <= new Date()
    ) {
      throw new AppError('VALIDATION_ERROR', 400, 'This password reset link is invalid or has expired.');
    }

    const passwordHash = await hashPassword(parsed.password);
    await prisma.$transaction([
      prisma.user.update({ where: { id: record.userId }, data: { passwordHash } }),
      prisma.verificationToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
    ]);

    await revokeAllUserSessions(record.userId);
    return NextResponse.json({ reset: true });
  } catch (err) {
    return toErrorResponse(err);
  }
}
