import { NextResponse } from 'next/server';
import { clearSession } from '@/lib/auth';
import { AppLogger } from '@/lib/logger';

export async function POST() {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();

  try {
    await clearSession();

    logger.info({
      action: 'auth.logout',
      method: 'POST',
      path: '/api/auth/logout',
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Logout berhasil',
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    logger.error({
      action: 'auth.logout',
      method: 'POST',
      path: '/api/auth/logout',
      statusCode: 500,
      durationMs: Date.now() - startedAt,
      message: e.message || 'Gagal logout.',
    });
    throw e;
  }
}
