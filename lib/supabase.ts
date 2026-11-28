import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedAdmin: SupabaseClient | null = null;

/**
 * Returns the configured Supabase Storage bucket name for progress photos.
 */
export function getProgressPhotosBucket(): string {
  return process.env.SUPABASE_STORAGE_BUCKET || 'progress-photos';
}

/**
 * Returns a cached server-side Supabase client authenticated with the service role key.
 */
export function getSupabaseAdmin(): SupabaseClient {
  if (cachedAdmin) return cachedAdmin;

  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      'Konfigurasi Supabase Storage belum lengkap (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).'
    );
  }

  cachedAdmin = createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return cachedAdmin;
}

/**
 * Extracts the storage object key from a Supabase public object URL.
 */
export function extractStorageObjectPath(
  publicUrl: string,
  bucket: string
): string | null {
  const marker = `/storage/v1/object/public/${bucket}/`;
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return null;

  const rawPath = publicUrl.slice(idx + marker.length).split('?')[0];
  if (!rawPath) return null;

  try {
    return decodeURIComponent(rawPath);
  } catch {
    return rawPath;
  }
}
