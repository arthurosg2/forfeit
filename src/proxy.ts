import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from './lib/session';

export async function proxy(req: NextRequest) {
  const sessionId = req.cookies.get('session_id')?.value;
  const { pathname } = req.nextUrl;

  // JWT válido — segue normalmente
  if (sessionId){
    const payload = await verifySession(sessionId)
    if (payload) {
      const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
      const cspHeader = `default-src 'self'; script-src 'self' 'nonce-${nonce}' 'strict-dynamic'; style-src 'self' 'nonce-${nonce}'; img-src 'self' blob: data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests;`;
      
      const requestHeaders = new Headers(req.headers)
      requestHeaders.set('x-session', JSON.stringify(payload)); // Passa o payload via header
      requestHeaders.set('x-nonce', nonce)
      requestHeaders.set('Content-Security-Policy', cspHeader)
      
      const response = NextResponse.next({ request: { headers: requestHeaders } })
      response.headers.set('Content-Security-Policy', cspHeader)
      if (pathname.startsWith('/auth/signin') || pathname.startsWith('/auth/signup')) {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
      return response
    }
  }
  
  const refreshToken = req.cookies.get('refresh_token')?.value;

  // JWT inválido/expirado — tenta refresh via Route Handler
  console.log('Session ID inválido ou ausente. Tentando refresh...', { sessionId, refreshToken });
  if (refreshToken) {
    const redirectTo = req.nextUrl.pathname + req.nextUrl.search;
    return NextResponse.redirect(
      new URL(`/api/auth/refresh?redirect=${encodeURIComponent(redirectTo)}`, req.url)
    );
  }

  // Sem cookies — redireciona para login (apenas se não estiver já no auth)
  if (pathname.startsWith('/auth/signin') || pathname.startsWith('/auth/signup')) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL('/auth/signin', req.url));
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/api/connection/steam/:path*',
    '/auth/signin/:path*',
    '/auth/signup/:path*',
  ],
};
