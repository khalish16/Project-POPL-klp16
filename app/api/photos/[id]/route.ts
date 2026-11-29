import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import {
  extractStorageObjectPath,
  getProgressPhotosBucket,
  getSupabaseAdmin,
} from '@/lib/supabase';
import { AppLogger } from '@/lib/logger';

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;
  let photoId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const { id } = await params;
    photoId = Number(id);

    const photo = await prisma.progressPhoto.findFirst({
      where: { id: photoId, userId: u.id },
    });

    if (!photo) {
      const message = 'Foto tidak ditemukan.';
      logger.warn({
        action: 'photos.delete',
        method: 'DELETE',
        path: '/api/photos/[id]',
        userId,
        statusCode: 404,
        durationMs: Date.now() - startedAt,
        message,
        metadata: { photoId },
      });
      return NextResponse.json({ message }, { status: 404 });
    }

    await prisma.progressPhoto.delete({ where: { id: photo.id } });

    const bucket = getProgressPhotosBucket();
    const objectPath = extractStorageObjectPath(photo.path, bucket);
    if (objectPath) {
      try {
        await getSupabaseAdmin().storage.from(bucket).remove([objectPath]);
      } catch {
        // Ignore storage cleanup failure so DB deletion remains consistent
        logger.warn({
          action: 'photos.delete.storage_cleanup',
          method: 'DELETE',
          path: '/api/photos/[id]',
          userId,
          statusCode: 200,
          durationMs: Date.now() - startedAt,
          message: 'Gagal membersihkan storage; data DB tetap dihapus.',
          metadata: { photoId: photo.id },
        });
      }
    }

    logger.info({
      action: 'photos.delete',
      method: 'DELETE',
      path: '/api/photos/[id]',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Foto progress dihapus',
      metadata: { photoId: photo.id },
    });

    return NextResponse.json({ success: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Gagal menghapus foto.';
    const statusCode = message === 'UNAUTHORIZED' ? 401 : 400;

    logger.error({
      action: 'photos.delete',
      method: 'DELETE',
      path: '/api/photos/[id]',
      userId,
      statusCode,
      durationMs: Date.now() - startedAt,
      message,
      metadata: photoId === undefined ? undefined : { photoId },
    });

    return NextResponse.json({ message }, { status: statusCode });
  }
}
