import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Temporarily disable middleware to fix redirection issues
  console.log(`[Middleware DISABLED] Request path: ${request.nextUrl.pathname}`);
  return NextResponse.next();
}// Configure the paths that middleware will run on
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)',
  ],
};
