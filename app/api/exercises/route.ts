import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { WorkoutService } from '@/lib/services/WorkoutService';
import { AppLogger } from '@/lib/logger';

export async function POST(req: Request) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;
  let workoutId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { workoutId: rawWorkoutId, name } = await req.json();
    workoutId = Number(rawWorkoutId);
    const exercise = await new WorkoutService().addExercise(
      u.id,
      workoutId,
      name
    );

    logger.info({
      action: 'exercises.create',
      method: 'POST',
      path: '/api/exercises',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Exercise ditambahkan',
      metadata: { workoutId, exerciseId: exercise.id },
    });

    return NextResponse.json(exercise);
  } catch (e: any) {
    logger.error({
      action: 'exercises.create',
      method: 'POST',
      path: '/api/exercises',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: workoutId === undefined ? undefined : { workoutId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
