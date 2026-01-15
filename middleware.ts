// import NextAuth from 'next-auth';
// import { authConfig } from './auth.config';


// export const { auth: middleware } = NextAuth(authConfig);


import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only protect specific routes
  if (pathname.startsWith("/dashboard")) {
    const hasSession =
      req.cookies.has("__Secure-next-auth.session-token") ||
      req.cookies.has("next-auth.session-token");

    if (!hasSession) {
      return NextResponse.redirect(
        new URL("/sign-in", req.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
