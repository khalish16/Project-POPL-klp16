import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { ProgressService } from '@/lib/services/ProgressService';
import { AppLogger } from '@/lib/logger';

export async function GET() {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const progress = await new ProgressService().list(u.id);

    logger.info({
      action: 'progress.list',
      method: 'GET',
      path: '/api/progress',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Daftar progress diambil',
    });

    return NextResponse.json(progress);
  } catch (e: any) {
    logger.error({
      action: 'progress.list',
      method: 'GET',
      path: '/api/progress',
      userId,
      statusCode: 500,
      durationMs: Date.now() - startedAt,
      message: e.message,
    });
    throw e;
  }
}

export async function POST(req: Request) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const d = await req.json();
    const progress = await new ProgressService().add(u.id, {
      weight: Number(d.weight),
      bodyFat: d.bodyFat === undefined ? undefined : Number(d.bodyFat),
    });

    logger.info({
      action: 'progress.create',
      method: 'POST',
      path: '/api/progress',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Progress ditambahkan',
      metadata: { progressId: progress.id },
    });

    return NextResponse.json(progress);
  } catch (e: any) {
    logger.error({
      action: 'progress.create',
      method: 'POST',
      path: '/api/progress',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
