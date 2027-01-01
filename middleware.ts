import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Redirect legacy admin URL
  if (pathname.startsWith("/admin/maids")) {
    return NextResponse.redirect(new URL("/admin/helpers", request.url));
  }

  // Quick redirect for visitors without a session. The real check of the
  // session is in lib/auth.ts, on the page and in every admin action.
  if (!request.cookies.has("admin_session")) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/maids/:path*", "/admin/helpers/:path*"],
};
