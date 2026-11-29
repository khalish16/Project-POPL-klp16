import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const protectedPaths = ['/dashboard', '/workout', '/nutrition', '/progress'];
  const authenticated = Boolean(req.cookies.get('gymtrack_session'));

  console.info(
    JSON.stringify({
      timestamp: new Date().toISOString(),
      level: 'INFO',
      service: 'gymtrack',
      action: 'middleware.request',
      method: req.method,
      path: req.nextUrl.pathname,
      authenticated,
    })
  );

  if (
    protectedPaths.some((path) => req.nextUrl.pathname.startsWith(path)) &&
    !authenticated
  ) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/workout/:path*',
    '/nutrition/:path*',
    '/progress/:path*',
  ],
};
