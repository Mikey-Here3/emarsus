import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database/prisma';
import { matchDevDemoCredentials } from '@/lib/security/dev-demo-auth';
import { verifyPassword } from '@/lib/security/password';
import { checkRateLimit } from '@/lib/security/rate-limit';
import { createSession } from '@/lib/security/session';
import { AppError, toErrorResponse } from '@/lib/validation/errors';
import { loginSchema } from '@/modules/auth/schemas';

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
    const limit = checkRateLimit(`login:${ip}`, 15, 15 * 60_000);
    if (!limit.allowed) {
      throw new AppError('RATE_LIMITED', 429, 'Too many sign-in attempts. Please wait and try again.');
    }

    const body = await request.json();
    const parsed = loginSchema.parse(body);

    // Local dev test credentials when DATABASE_URL is not configured yet
    const demoAccount = matchDevDemoCredentials(parsed.email, parsed.password);
    if (demoAccount) {
      await createSession(demoAccount.user.id, {
        ipAddress: ip,
        userAgent: request.headers.get('user-agent'),
      });
      return NextResponse.json({
        user: {
          id: demoAccount.user.id,
          email: demoAccount.user.email,
          fullName: demoAccount.user.fullName,
          role: demoAccount.user.role,
        },
        redirectTo: demoAccount.redirectTo,
      });
    }

    const user = await prisma.user.findUnique({ where: { email: parsed.email } });
    if (!user) {
      throw new AppError('UNAUTHENTICATED', 401, 'Invalid email or password.');
    }

    if (user.status !== 'ACTIVE') {
      throw new AppError('FORBIDDEN', 403, 'This account is currently suspended. Contact support.');
    }

    const valid = await verifyPassword(parsed.password, user.passwordHash);
    if (!valid) {
      throw new AppError('UNAUTHENTICATED', 401, 'Invalid email or password.');
    }

    await createSession(user.id, {
      ipAddress: ip,
      userAgent: request.headers.get('user-agent'),
    });

    const redirectTo =
      user.role === 'STUDENT'
        ? '/student'
        : user.role === 'LANDLORD'
          ? '/landlord'
          : '/admin';

    return NextResponse.json({
      user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role },
      redirectTo,
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
