import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getProgressPhotosBucket, getSupabaseAdmin } from '@/lib/supabase';

export async function GET() {
  try {
    const u = await requireUser();
    const photos = await prisma.progressPhoto.findMany({
      where: { userId: u.id },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(photos);
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'UNAUTHORIZED';
    return NextResponse.json(
      { message },
      { status: message === 'UNAUTHORIZED' ? 401 : 400 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const u = await requireUser();
    const form = await req.formData();
    const file = form.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: 'File tidak ditemukan.' },
        { status: 400 }
      );
    }
    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { message: 'File harus berupa gambar.' },
        { status: 400 }
      );
    }
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { message: 'Ukuran maksimal 5 MB.' },
        { status: 400 }
      );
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
      return NextResponse.json(
        { message: 'Gagal mengunggah foto ke storage.' },
        { status: 500 }
      );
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

    return NextResponse.json(created);
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Gagal mengunggah foto.';
    return NextResponse.json(
      { message },
      { status: message === 'UNAUTHORIZED' ? 401 : 400 }
    );
  }
}
