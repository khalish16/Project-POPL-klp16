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
  let measurementId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    measurementId = Number(id);
    const d = await req.json();
    const result = await prisma.bodyMeasurement.updateMany({
      where: { id: measurementId, userId: u.id },
      data: d,
    });

    logger.info({
      action: 'measurements.update',
      method: 'PUT',
      path: '/api/measurements/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Measurement diperbarui',
      metadata: { measurementId, updatedCount: result.count },
    });

    return NextResponse.json(result);
  } catch (e: any) {
    logger.error({
      action: 'measurements.update',
      method: 'PUT',
      path: '/api/measurements/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: measurementId === undefined ? undefined : { measurementId },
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
  let measurementId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    measurementId = Number(id);
    await prisma.bodyMeasurement.deleteMany({
      where: { id: measurementId, userId: u.id },
    });

    logger.info({
      action: 'measurements.delete',
      method: 'DELETE',
      path: '/api/measurements/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Measurement dihapus',
      metadata: { measurementId },
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    logger.error({
      action: 'measurements.delete',
      method: 'DELETE',
      path: '/api/measurements/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: measurementId === undefined ? undefined : { measurementId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
