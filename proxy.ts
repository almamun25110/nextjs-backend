import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function proxy(request: NextRequest) {
    const path = request.nextUrl.pathname;
    const publicPaths = path === '/login' || path === '/signup' || path === '/verifyemail';
    const token = request.cookies.get('token')?.value || "";

    if (publicPaths && token) {
        return NextResponse.redirect(new URL('/', request.url))
    }
 
  if(!publicPaths && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
    }
}

export const config = {
  matcher: [
    '/',
    '/login',
    '/signup',
    '/verifyemail',
    '/me',
  ],
}