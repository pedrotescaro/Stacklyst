import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';
import { verifyBearerIdentity } from '@/lib/supabase/bearer';
import { AppError } from '@/lib/errors';

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  // This internal job authenticates the Vercel cron token in its own handler.
  if (pathname === '/api/internal/graph-sync') return NextResponse.next();
  if (
    pathname === '/api/auth/callback' &&
    (request.nextUrl.searchParams.get('client') === 'mobile' ||
      request.nextUrl.searchParams.get('addAccount') === '1')
  ) {
    return NextResponse.next();
  }
  if (pathname === '/api/mobile/auth/bootstrap' && !request.headers.has('authorization')) {
    return NextResponse.json(
      { error: 'UNAUTHORIZED', message: 'Autenticação necessária' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }
  if (pathname.startsWith('/api/') && request.headers.has('authorization')) {
    try {
      await verifyBearerIdentity(request.headers.get('authorization')!);
      return NextResponse.next();
    } catch (error) {
      return NextResponse.json(
        {
          error: error instanceof AppError ? error.code : 'AUTH_UNAVAILABLE',
          message: error instanceof AppError ? error.message : 'Autenticação indisponível.',
        },
        { status: error instanceof AppError ? error.statusCode : 503 }
      );
    }
  }

  // Handle hybrid app / tracking actions from browser extensions to prevent console errors and 500s
  if (pathname.startsWith('/hybridaction/')) {
    const callback = request.nextUrl.searchParams.get('__callback__');
    if (callback && /^[a-zA-Z0-9_$.]{1,64}$/.test(callback)) {
      return new NextResponse(`${callback}({});`, {
        headers: {
          'Content-Type': 'application/javascript; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
        },
        status: 200,
      });
    }
    return NextResponse.json({ success: true });
  }

  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images/assets or public assets
     *
     * API routes intentionally pass through so Supabase can rotate session
     * cookies before authenticated Route Handlers execute.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
