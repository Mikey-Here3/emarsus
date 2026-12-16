import { NextResponse } from 'next/server';
import { revokeCurrentSession } from '@/lib/security/session';
import { toErrorResponse } from '@/lib/validation/errors';

export async function POST() {
  try {
    await revokeCurrentSession();
    return NextResponse.json({ signedOut: true });
  } catch (err) {
    return toErrorResponse(err);
  }
}
