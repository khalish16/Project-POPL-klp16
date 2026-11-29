import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { WorkoutService } from '@/lib/services/WorkoutService';
import { AppLogger } from '@/lib/logger';

export async function GET() {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const s = new WorkoutService();
    const active = await s.active(u.id);
    const history = await s.list(u.id);

    logger.info({
      action: 'workouts.list',
      method: 'GET',
      path: '/api/workouts',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Daftar workout diambil',
    });

    return NextResponse.json({ active, history });
  } catch (e: any) {
    logger.error({
      action: 'workouts.list',
      method: 'GET',
      path: '/api/workouts',
      userId,
      statusCode: 401,
      durationMs: Date.now() - startedAt,
      message: e.message,
    });
    return NextResponse.json({ message: e.message }, { status: 401 });
  }
}

export async function POST(req: Request) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;
  let workoutId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { name } = await req.json();
    const workout = await new WorkoutService().start(u.id, name);
    workoutId = workout.id;

    logger.info({
      action: 'workouts.create',
      method: 'POST',
      path: '/api/workouts',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Workout dimulai',
      metadata: { workoutId },
    });

    return NextResponse.json(workout);
  } catch (e: any) {
    logger.error({
      action: 'workouts.create',
      method: 'POST',
      path: '/api/workouts',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: workoutId === undefined ? undefined : { workoutId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
