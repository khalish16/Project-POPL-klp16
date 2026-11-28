import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

function sanitizeError(err: unknown) {
  if (err instanceof Error) {
    const code = (err as { code?: string }).code;
    return {
      name: err.name,
      code,
      message: err.message.replace(/:\/\/[^@\s]+@/g, '://***@'),
    };
  }
  return { message: String(err) };
}

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json(
      {
        status: 'ok',
        database: 'connected',
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[health] database check failed:', sanitizeError(err));
    return NextResponse.json(
      {
        status: 'error',
        database: 'disconnected',
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}
