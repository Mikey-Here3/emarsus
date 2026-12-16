import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database/prisma';
import { queueAndSendEmail } from '@/lib/email/email';
import { hashPassword } from '@/lib/security/password';
import { checkRateLimit } from '@/lib/security/rate-limit';
import { createSession, generateOpaqueToken, hashToken } from '@/lib/security/session';
import { AppError, toErrorResponse } from '@/lib/validation/errors';
import { publicRegisterSchema } from '@/modules/auth/schemas';

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
    const limit = checkRateLimit(`register:${ip}`, 10, 15 * 60_000);
    if (!limit.allowed) {
      throw new AppError('RATE_LIMITED', 429, 'Too many registration attempts. Please try again later.');
    }

    const body = await request.json();
    const parsed = publicRegisterSchema.parse(body);

    const existing = await prisma.user.findUnique({ where: { email: parsed.email } });
    if (existing) {
      throw new AppError('VALIDATION_ERROR', 409, 'An account with this email already exists.');
    }

    const passwordHash = await hashPassword(parsed.password);
    const verifyTokenRaw = generateOpaqueToken();

    const user = await prisma.user.create({
      data: {
        email: parsed.email,
        passwordHash,
        fullName: parsed.fullName,
        role: parsed.role, // Strictly STUDENT or LANDLORD (validated by Zod)
        ...(parsed.role === 'STUDENT'
          ? { studentProfile: { create: {} } }
          : {
              landlordProfile: {
                create: {
                  displayName: parsed.fullName,
                  operatingCity: 'Warsaw',
                },
              },
            }),
        verificationTokens: {
          create: {
            type: 'EMAIL_VERIFY',
            tokenHash: hashToken(verifyTokenRaw),
            expiresAt: new Date(Date.now() + 24 * 3_600_000),
          },
        },
      },
      select: { id: true, email: true, fullName: true, role: true },
    });

    await createSession(user.id, {
      ipAddress: ip,
      userAgent: request.headers.get('user-agent'),
    });

    await queueAndSendEmail({
      toEmail: user.email,
      template: 'verify_email',
      subject: 'Verify your ErasmusHousing.org account',
      payload: {
        fullName: user.fullName,
        verifyUrl: `${process.env.APP_URL ?? 'http://localhost:3000'}/verify-email?token=${verifyTokenRaw}`,
      },
    });

    const redirectTo = user.role === 'LANDLORD' ? '/landlord' : '/student';
    return NextResponse.json({ user, redirectTo }, { status: 201 });
  } catch (err) {
    return toErrorResponse(err);
  }
}
