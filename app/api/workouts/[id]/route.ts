import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { AppLogger } from '@/lib/logger';

export async function PUT(
  req: Request,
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
    const { name } = await req.json();
    const result = await prisma.workoutSession.updateMany({
      where: { id: workoutId, userId: u.id },
      data: { name },
    });

    logger.info({
      action: 'workouts.update',
      method: 'PUT',
      path: '/api/workouts/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Workout diperbarui',
      metadata: { workoutId, updatedCount: result.count },
    });

    return NextResponse.json(result);
  } catch (e: any) {
    logger.error({
      action: 'workouts.update',
      method: 'PUT',
      path: '/api/workouts/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: workoutId === undefined ? undefined : { workoutId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}

export async function DELETE(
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
    await prisma.workoutSession.deleteMany({
      where: { id: workoutId, userId: u.id },
    });

    logger.info({
      action: 'workouts.delete',
      method: 'DELETE',
      path: '/api/workouts/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Workout dihapus',
      metadata: { workoutId },
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    logger.error({
      action: 'workouts.delete',
      method: 'DELETE',
      path: '/api/workouts/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: workoutId === undefined ? undefined : { workoutId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
