import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database/prisma';
import { queueAndSendEmail } from '@/lib/email/email';
import { checkRateLimit } from '@/lib/security/rate-limit';
import { generateOpaqueToken, hashToken } from '@/lib/security/session';
import { AppError, toErrorResponse } from '@/lib/validation/errors';
import { forgotPasswordSchema } from '@/modules/auth/schemas';

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
    const limit = checkRateLimit(`forgot:${ip}`, 5, 15 * 60_000);
    if (!limit.allowed) {
      throw new AppError('RATE_LIMITED', 429, 'Too many reset requests. Please try again shortly.');
    }

    const body = await request.json();
    const parsed = forgotPasswordSchema.parse(body);

    const user = await prisma.user.findUnique({ where: { email: parsed.email } });
    if (user && user.status === 'ACTIVE') {
      const rawToken = generateOpaqueToken();
      await prisma.verificationToken.create({
        data: {
          userId: user.id,
          type: 'PASSWORD_RESET',
          tokenHash: hashToken(rawToken),
          expiresAt: new Date(Date.now() + 60 * 60_000), // 1 hour
        },
      });
      await queueAndSendEmail({
        toEmail: user.email,
        template: 'password_reset',
        subject: 'Reset your ErasmusHousing.org password',
        payload: {
          resetUrl: `${process.env.APP_URL ?? 'http://localhost:3000'}/reset-password?token=${rawToken}`,
        },
      });
    }

    // Non-enumerating response (AT-02 / UC-02)
    return NextResponse.json({
      sent: true,
      message: 'If an active account exists for this email, a password reset link has been sent.',
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
