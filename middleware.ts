import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const adminSession = request.cookies.get('admin_session')?.value;
  const isLoginPage = request.nextUrl.pathname === '/admin-sudsfi/login';
  const isAdminPortal = request.nextUrl.pathname.startsWith('/admin-sudsfi') && !isLoginPage;

  if (isAdminPortal && !adminSession) {
    // Redirect unauthorized users to the login page
    return NextResponse.redirect(new URL('/admin-sudsfi/login', request.url));
  }

  if (isLoginPage && adminSession) {
    // If logged in and trying to access login page, redirect to dashboard
    return NextResponse.redirect(new URL('/admin-sudsfi', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin-sudsfi/:path*'],
};
