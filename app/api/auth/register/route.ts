import { NextResponse } from 'next/server';
import { UserService } from '@/lib/services/UserService';
import { setSession } from '@/lib/auth';
import { AppLogger } from '@/lib/logger';

export async function POST(req: Request) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const { username, password } = await req.json();
    const user = await new UserService().register(username, password);
    userId = user.id;
    await setSession(user.id);

    logger.info({
      action: 'auth.register',
      method: 'POST',
      path: '/api/auth/register',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Register berhasil',
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    const message = e.message || 'Gagal register.';
    logger.error({
      action: 'auth.register',
      method: 'POST',
      path: '/api/auth/register',
      userId,
      statusCode: 400,
      durationMs: Date.now() - startedAt,
      message,
    });
    return NextResponse.json({ message }, { status: 400 });
  }
}
