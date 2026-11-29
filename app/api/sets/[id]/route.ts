import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { AppLogger } from '@/lib/logger';

async function getSet(id: number, userId: number) {
  return prisma.exerciseSet.findFirst({
    where: {
      id,
      exercise: {
        workout: {
          userId,
        },
      },
    },
  });
}

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;
  let setId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    setId = Number(id);

    const set = await getSet(setId, u.id);

    if (!set) {
      logger.warn({
        action: 'sets.delete',
        method: 'DELETE',
        path: '/api/sets/[id]',
        userId,
        statusCode: 404,
        durationMs: Date.now() - startedAt,
        message: 'Set tidak ditemukan.',
        metadata: { setId },
      });
      return NextResponse.json(
        { message: 'Set tidak ditemukan.' },
        { status: 404 }
      );
    }

    await prisma.exerciseSet.delete({ where: { id: set.id } });

    logger.info({
      action: 'sets.delete',
      method: 'DELETE',
      path: '/api/sets/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Set dihapus',
      metadata: { setId: set.id },
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    logger.error({
      action: 'sets.delete',
      method: 'DELETE',
      path: '/api/sets/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: setId === undefined ? undefined : { setId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;
  let setId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    setId = Number(id);

    const set = await getSet(setId, u.id);

    if (!set) {
      logger.warn({
        action: 'sets.update',
        method: 'PUT',
        path: '/api/sets/[id]',
        userId,
        statusCode: 404,
        durationMs: Date.now() - startedAt,
        message: 'Set tidak ditemukan.',
        metadata: { setId },
      });
      return NextResponse.json(
        { message: 'Set tidak ditemukan.' },
        { status: 404 }
      );
    }

    const d = await req.json();
    const updated = await prisma.exerciseSet.update({
      where: { id: set.id },
      data: {
        weight: Number(d.weight),
        reps: Number(d.reps),
        note: d.note,
      },
    });

    logger.info({
      action: 'sets.update',
      method: 'PUT',
      path: '/api/sets/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Set diperbarui',
      metadata: { setId: set.id },
    });

    return NextResponse.json(updated);
  } catch (e: any) {
    logger.error({
      action: 'sets.update',
      method: 'PUT',
      path: '/api/sets/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: setId === undefined ? undefined : { setId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
