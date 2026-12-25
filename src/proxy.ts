import { NextResponse, type NextRequest } from "next/server";

// Pass the actual requested path to server layouts; authentication stays in
// layouts/actions. Overwrite any client-supplied value of this internal header.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // These pages have an HTML and a Markdown version (see `markdownPages` in
  // next.config.ts), so caches must keep the two apart. On Vercel, headers set
  // in next.config.ts or by a prerendered route lose to Next's own Vary value.
  if (pathname === "/" || pathname === "/md" || pathname.startsWith("/games/") || pathname.startsWith("/md/")) {
    const response = NextResponse.next();
    response.headers.append("Vary", "Accept");
    return response;
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-blync-request-path", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/", "/games/:category/:slug", "/md/:path*", "/play/:path*", "/memory-game/:path*", "/dashboard/:path*", "/admin/:path*", "/login", "/register"],
};
