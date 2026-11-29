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
    const profile = await prisma.userProfile.findUnique({
      where: { userId: u.id },
    });

    logger.info({
      action: 'profile.get',
      method: 'GET',
      path: '/api/profile',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Profil diambil',
    });

    return NextResponse.json(profile);
  } catch (e: any) {
    logger.error({
      action: 'profile.get',
      method: 'GET',
      path: '/api/profile',
      userId,
      statusCode: 500,
      durationMs: Date.now() - startedAt,
      message: e.message,
    });
    throw e;
  }
}

export async function PUT(req: Request) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const d = await req.json();
    const profile = await prisma.userProfile.upsert({
      where: { userId: u.id },
      create: { userId: u.id, ...d },
      update: d,
    });

    logger.info({
      action: 'profile.upsert',
      method: 'PUT',
      path: '/api/profile',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Profil disimpan',
    });

    return NextResponse.json(profile);
  } catch (e: any) {
    logger.error({
      action: 'profile.upsert',
      method: 'PUT',
      path: '/api/profile',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}

export async function DELETE() {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    await prisma.userProfile.deleteMany({ where: { userId: u.id } });

    logger.info({
      action: 'profile.delete',
      method: 'DELETE',
      path: '/api/profile',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Profil dihapus',
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    logger.error({
      action: 'profile.delete',
      method: 'DELETE',
      path: '/api/profile',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
