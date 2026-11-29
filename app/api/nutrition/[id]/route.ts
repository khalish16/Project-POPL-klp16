import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { AppLogger } from '@/lib/logger';

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;
  let nutritionId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    nutritionId = Number(id);
    await prisma.nutritionProfile.deleteMany({
      where: { id: nutritionId, userId: u.id },
    });

    logger.info({
      action: 'nutrition.delete',
      method: 'DELETE',
      path: '/api/nutrition/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Profil nutrisi dihapus',
      metadata: { nutritionId },
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    logger.error({
      action: 'nutrition.delete',
      method: 'DELETE',
      path: '/api/nutrition/[id]',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message: e.message,
      metadata: nutritionId === undefined ? undefined : { nutritionId },
    });
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}
