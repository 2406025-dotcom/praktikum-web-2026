import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const AUTH_COOKIE = 'praktikum_session';

export const config = {
  matcher: ['/dashboard/:path*'],
};

export function proxy(request: NextRequest) {
  const sessionCookie = request.cookies.get(AUTH_COOKIE);
  if (!sessionCookie) {
    const loginUrl = new URL('/login', request.nextUrl.origin);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}
