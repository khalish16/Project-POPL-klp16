import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { WorkoutService } from '@/lib/services/WorkoutService';
import { AppLogger } from '@/lib/logger';

export async function POST(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;
  let workoutId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    workoutId = Number(id);
    const result = await new WorkoutService().cancel(u.id, workoutId);

    logger.info({
      action: 'workouts.cancel',
      method: 'POST',
      path: '/api/workouts/[id]/cancel',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Workout dibatalkan',
      metadata: { workoutId, updatedCount: result.count },
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    logger.error({
      action: 'workouts.cancel',
      method: 'POST',
      path: '/api/workouts/[id]/cancel',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: workoutId === undefined ? undefined : { workoutId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
