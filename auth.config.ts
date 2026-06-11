/* eslint-disable @typescript-eslint/no-explicit-any */
import type { NextAuthConfig } from 'next-auth';
import { NextResponse } from 'next/server';

export const authConfig = {
  providers: [], // Required by NextAuthConfig type
  callbacks: {
    authorized({ request, auth }: any) {
      // Array of regex patterns of paths we want to protect
        const protectedPaths = [
        /\/shipping-address/,
        /\/payment-method/,
        /\/place-order/,
        /\/profile/,
        /\/user\/(.*)/,
        /\/order\/(.*)/,
        /\/admin/,
        /\/dashboard/,
      ];

      // Get pathname from the req URL object
      const { pathname } = request.nextUrl;
      
      // Check if user is not authenticated and accessing a protected path
      if (!auth && protectedPaths.some((p) => p.test(pathname))) return false;


    

      // Check for session cart cookie
      if (!request.cookies.get('sessionCartId')) {
        const sessionCartId = crypto.randomUUID();

        // Forward cookie on the request so server components can read it on first visit
        const requestHeaders = new Headers(request.headers);
        const existingCookie = request.headers.get('cookie');
        requestHeaders.set(
          'cookie',
          existingCookie
            ? `${existingCookie}; sessionCartId=${sessionCartId}`
            : `sessionCartId=${sessionCartId}`
        );

        const response = NextResponse.next({
          request: { headers: requestHeaders },
        });

        response.cookies.set('sessionCartId', sessionCartId);

        return response;
      }

      return true;
    },
  },
} satisfies NextAuthConfig;