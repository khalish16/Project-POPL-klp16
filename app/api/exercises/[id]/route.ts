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
  let exerciseId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    exerciseId = Number(id);
    const { name } = await req.json();
    const exercise = await prisma.exercise.findFirst({
      where: { id: exerciseId, workout: { userId: u.id } },
    });

    if (!exercise) {
      logger.warn({
        action: 'exercises.update',
        method: 'PUT',
        path: '/api/exercises/[id]',
        userId,
        statusCode: 404,
        durationMs: Date.now() - startedAt,
        message: 'Exercise tidak ditemukan.',
        metadata: { exerciseId },
      });
      return NextResponse.json(
        { message: 'Exercise tidak ditemukan.' },
        { status: 404 }
      );
    }

    const updated = await prisma.exercise.update({
      where: { id: exercise.id },
      data: { name },
    });

    logger.info({
      action: 'exercises.update',
      method: 'PUT',
      path: '/api/exercises/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Exercise diperbarui',
      metadata: { exerciseId: exercise.id },
    });

    return NextResponse.json(updated);
  } catch (e: any) {
    logger.error({
      action: 'exercises.update',
      method: 'PUT',
      path: '/api/exercises/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: exerciseId === undefined ? undefined : { exerciseId },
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
  let exerciseId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    exerciseId = Number(id);
    const exercise = await prisma.exercise.findFirst({
      where: { id: exerciseId, workout: { userId: u.id } },
    });

    if (!exercise) {
      logger.warn({
        action: 'exercises.delete',
        method: 'DELETE',
        path: '/api/exercises/[id]',
        userId,
        statusCode: 404,
        durationMs: Date.now() - startedAt,
        message: 'Exercise tidak ditemukan.',
        metadata: { exerciseId },
      });
      return NextResponse.json(
        { message: 'Exercise tidak ditemukan.' },
        { status: 404 }
      );
    }

    await prisma.exercise.delete({ where: { id: exercise.id } });

    logger.info({
      action: 'exercises.delete',
      method: 'DELETE',
      path: '/api/exercises/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Exercise dihapus',
      metadata: { exerciseId: exercise.id },
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    logger.error({
      action: 'exercises.delete',
      method: 'DELETE',
      path: '/api/exercises/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: exerciseId === undefined ? undefined : { exerciseId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
