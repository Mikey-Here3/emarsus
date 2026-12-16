import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/database/prisma';
import { checkRateLimit } from '@/lib/security/rate-limit';
import { logger } from '@/lib/utilities/logger';
import { AppError, toErrorResponse } from '@/lib/validation/errors';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address'),
  role: z.enum(['Student', 'Landlord', 'University / Partner', 'Other']),
  subject: z.string().trim().min(3, 'Subject must be at least 3 characters').max(150),
  message: z.string().trim().min(20, 'Please write at least 20 characters').max(2000),
  // Hidden honeypot field — must stay empty
  website: z.string().max(0).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
    const limit = checkRateLimit(`contact:${ip}`, 5, 10 * 60_000);
    if (!limit.allowed) {
      throw new AppError('RATE_LIMITED', 429, 'Too many contact requests. Please wait a few minutes.');
    }

    const body = await request.json();
    if (body && typeof body.website === 'string' && body.website.trim().length > 0) {
      // Quietly accept honeypot spam without storing
      return NextResponse.json({ received: true }, { status: 201 });
    }

    const parsed = contactSchema.parse(body);

    try {
      await prisma.contactInquiry.create({
        data: {
          name: parsed.name,
          email: parsed.email,
          role: parsed.role,
          subject: parsed.subject,
          message: parsed.message,
        },
      });
    } catch (dbErr) {
      if (process.env.NODE_ENV === 'production') {
        throw dbErr;
      }
      logger.warn('Contact inquiry logged in dev console fallback (DB offline)', {
        role: parsed.role,
        subject: parsed.subject,
      });
    }

    return NextResponse.json(
      {
        received: true,
        message: 'Thank you. Your inquiry has been received by the ErasmusHousing Warsaw team.',
      },
      { status: 201 },
    );
  } catch (err) {
    return toErrorResponse(err);
  }
}
