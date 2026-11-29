import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { ProgressService } from '@/lib/services/ProgressService';
import { AppLogger } from '@/lib/logger';

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;
  let progressId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    progressId = Number(id);
    await new ProgressService().delete(u.id, progressId);

    logger.info({
      action: 'progress.delete',
      method: 'DELETE',
      path: '/api/progress/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Progress dihapus',
      metadata: { progressId },
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    logger.error({
      action: 'progress.delete',
      method: 'DELETE',
      path: '/api/progress/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: progressId === undefined ? undefined : { progressId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
