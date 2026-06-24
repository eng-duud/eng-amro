import { NextRequest, NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname.startsWith('/admin');
  const isLoginPage = pathname === '/admin/login';
  const isStaticAsset = pathname.startsWith('/_next') || pathname.includes('.');

  if (!isAdminRoute || isLoginPage || isStaticAsset) {
    return NextResponse.next();
  }

  const sessionCookie = request.cookies.get('next-auth.session-token')?.value
    ?? request.cookies.get('__Secure-next-auth.session-token')?.value;

  if (!sessionCookie) {
    const loginUrl = new URL('/admin/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
