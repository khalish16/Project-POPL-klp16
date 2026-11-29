import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { WorkoutService } from '@/lib/services/WorkoutService';
import { AppLogger } from '@/lib/logger';

export async function POST(req: Request) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;
  let exerciseId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { exerciseId: rawExerciseId, weight, reps, note } = await req.json();
    exerciseId = Number(rawExerciseId);
    const set = await new WorkoutService().addSet(u.id, exerciseId, {
      weight: Number(weight),
      reps: Number(reps),
      note,
    });

    logger.info({
      action: 'sets.create',
      method: 'POST',
      path: '/api/sets',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Set ditambahkan',
      metadata: { exerciseId, setId: set.id },
    });

    return NextResponse.json(set);
  } catch (e: any) {
    logger.error({
      action: 'sets.create',
      method: 'POST',
      path: '/api/sets',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: exerciseId === undefined ? undefined : { exerciseId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
