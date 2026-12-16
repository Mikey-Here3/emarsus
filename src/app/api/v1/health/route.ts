import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'erasmushousing',
    phase: '2.1-foundation',
    timestamp: new Date().toISOString(),
  });
}
