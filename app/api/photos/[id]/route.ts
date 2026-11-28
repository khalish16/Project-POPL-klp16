import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import {
  extractStorageObjectPath,
  getProgressPhotosBucket,
  getSupabaseAdmin,
} from '@/lib/supabase';

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const u = await requireUser();
    const { id } = await params;

    const photo = await prisma.progressPhoto.findFirst({
      where: { id: Number(id), userId: u.id },
    });

    if (!photo) {
      return NextResponse.json(
        { message: 'Foto tidak ditemukan.' },
        { status: 404 }
      );
    }

    await prisma.progressPhoto.delete({ where: { id: photo.id } });

    const bucket = getProgressPhotosBucket();
    const objectPath = extractStorageObjectPath(photo.path, bucket);
    if (objectPath) {
      try {
        await getSupabaseAdmin().storage.from(bucket).remove([objectPath]);
      } catch {
        // Ignore storage cleanup failure so DB deletion remains consistent
      }
    }

    return NextResponse.json({ success: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Gagal menghapus foto.';
    return NextResponse.json(
      { message },
      { status: message === 'UNAUTHORIZED' ? 401 : 400 }
    );
  }
}
