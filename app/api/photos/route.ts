import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getProgressPhotosBucket, getSupabaseAdmin } from '@/lib/supabase';
import { AppLogger } from '@/lib/logger';

export async function GET() {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const photos = await prisma.progressPhoto.findMany({
      where: { userId: u.id },
      orderBy: { createdAt: 'desc' },
    });

    logger.info({
      action: 'photos.list',
      method: 'GET',
      path: '/api/photos',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Daftar foto progress diambil',
      metadata: { count: photos.length },
    });

    return NextResponse.json(photos);
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'UNAUTHORIZED';
    const statusCode = message === 'UNAUTHORIZED' ? 401 : 400;

    logger.error({
      action: 'photos.list',
      method: 'GET',
      path: '/api/photos',
      userId,
      statusCode,
      durationMs: Date.now() - startedAt,
      message,
    });

    return NextResponse.json({ message }, { status: statusCode });
  }
}

export async function POST(req: Request) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const u = await requireUser();
    userId = u.id;
    const form = await req.formData();
    const file = form.get('file');

    if (!(file instanceof File)) {
      const message = 'File tidak ditemukan.';
      logger.warn({
        action: 'photos.upload',
        method: 'POST',
        path: '/api/photos',
        userId,
        statusCode: 400,
        durationMs: Date.now() - startedAt,
        message,
      });
      return NextResponse.json({ message }, { status: 400 });
    }
    if (!file.type.startsWith('image/')) {
      const message = 'File harus berupa gambar.';
      logger.warn({
        action: 'photos.upload',
        method: 'POST',
        path: '/api/photos',
        userId,
        statusCode: 400,
        durationMs: Date.now() - startedAt,
        message,
        metadata: { fileType: file.type },
      });
      return NextResponse.json({ message }, { status: 400 });
    }
    if (file.size > 5 * 1024 * 1024) {
      const message = 'Ukuran maksimal 5 MB.';
      logger.warn({
        action: 'photos.upload',
        method: 'POST',
        path: '/api/photos',
        userId,
        statusCode: 400,
        durationMs: Date.now() - startedAt,
        message,
        metadata: { fileSize: file.size },
      });
      return NextResponse.json({ message }, { status: 400 });
    }

    const rawExt = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const ext = rawExt.replace(/[^a-z0-9]/g, '') || 'jpg';
    const storagePath = `${u.id}/${Date.now()}.${ext}`;

    const supabase = getSupabaseAdmin();
    const bucket = getProgressPhotosBucket();
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(storagePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      const message = 'Gagal mengunggah foto ke storage.';
      logger.error({
        action: 'photos.upload',
        method: 'POST',
        path: '/api/photos',
        userId,
        statusCode: 500,
        durationMs: Date.now() - startedAt,
        message,
      });
      return NextResponse.json({ message }, { status: 500 });
    }

    const { data: publicData } = supabase.storage
      .from(bucket)
      .getPublicUrl(storagePath);

    const created = await prisma.progressPhoto.create({
      data: {
        userId: u.id,
        path: publicData.publicUrl,
      },
    });

    logger.info({
      action: 'photos.upload',
      method: 'POST',
      path: '/api/photos',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Foto progress diunggah',
      metadata: { photoId: created.id },
    });

    return NextResponse.json(created);
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Gagal mengunggah foto.';
    const statusCode = message === 'UNAUTHORIZED' ? 401 : 400;

    logger.error({
      action: 'photos.upload',
      method: 'POST',
      path: '/api/photos',
      userId,
      statusCode,
      durationMs: Date.now() - startedAt,
      message,
    });

    return NextResponse.json({ message }, { status: statusCode });
  }
}
