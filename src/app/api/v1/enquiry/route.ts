import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/database/prisma';
import { checkRateLimit } from '@/lib/security/rate-limit';
import { logger } from '@/lib/utilities/logger';
import { AppError, toErrorResponse } from '@/lib/validation/errors';

const enquirySchema = z.object({
  monthlyBudget: z.coerce
    .number()
    .min(100, 'Please enter a monthly budget of at least 100')
    .max(25000, 'Monthly budget looks too high'),
  currency: z.enum(['EUR', 'PLN']).default('EUR'),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address'),
  city: z.string().trim().max(80).default('Warsaw'),
});

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
    const limit = checkRateLimit(`enquiry:${ip}`, 8, 10 * 60_000);
    if (!limit.allowed) {
      throw new AppError('RATE_LIMITED', 429, 'Too many enquiries. Please wait a few minutes.');
    }

    const body = await request.json();
    const parsed = enquirySchema.parse(body);

    if (process.env.DATABASE_URL) {
      try {
        await prisma.contactInquiry.create({
          data: {
            name: 'Student Home Finder',
            email: parsed.email,
            role: 'Student',
            subject: `Find me a home (${parsed.city} · ${parsed.monthlyBudget} ${parsed.currency}/mo)`,
            message: `Quick shortcut enquiry — City: ${parsed.city}, Monthly budget: ${parsed.monthlyBudget} ${parsed.currency}, Contact email: ${parsed.email}`,
          },
        });
      } catch (dbErr) {
        logger.warn('Enquiry DB storage unavailable; logged fallback', {
          error: dbErr instanceof Error ? dbErr.message : String(dbErr),
        });
      }
    } else {
      logger.info('Find-me-a-home enquiry received (preview mode)', {
        city: parsed.city,
        budget: `${parsed.monthlyBudget} ${parsed.currency}`,
      });
    }

    return NextResponse.json(
      {
        received: true,
        message: `Thanks! We received your ${parsed.monthlyBudget} ${parsed.currency}/month housing enquiry for ${parsed.city}. Our team will follow up at ${parsed.email}.`,
      },
      { status: 201 },
    );
  } catch (err) {
    return toErrorResponse(err);
  }
}
