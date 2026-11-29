import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { AppLogger } from '@/lib/logger';

export async function GET() {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const measurements = await prisma.bodyMeasurement.findMany({
      where: { userId: u.id },
      orderBy: { measuredAt: 'desc' },
    });

    logger.info({
      action: 'measurements.list',
      method: 'GET',
      path: '/api/measurements',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Daftar measurement diambil',
    });

    return NextResponse.json(measurements);
  } catch (e: any) {
    logger.error({
      action: 'measurements.list',
      method: 'GET',
      path: '/api/measurements',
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
    const measurement = await prisma.bodyMeasurement.create({
      data: { userId: u.id, ...d },
    });

    logger.info({
      action: 'measurements.create',
      method: 'POST',
      path: '/api/measurements',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Measurement ditambahkan',
      metadata: { measurementId: measurement.id },
    });

    return NextResponse.json(measurement);
  } catch (e: any) {
    logger.error({
      action: 'measurements.create',
      method: 'POST',
      path: '/api/measurements',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
