// middleware.ts
import { NextRequest, NextResponse } from 'next/server'

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value

  // Protect all /authenticated/* routes
  if (req.nextUrl.pathname.startsWith('/authenticated')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url))
    }
  }

  return NextResponse.next()
}
export const config = {
    matcher: ['/authenticated/:path*'], // only protect these
  }