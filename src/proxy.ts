import { NextResponse, type NextRequest } from "next/server";

// Pass the actual requested path to server layouts; authentication stays in
// layouts/actions. Overwrite any client-supplied value of this internal header.
export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-blync-request-path", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/play/:path*", "/memory-game/:path*", "/dashboard/:path*", "/admin/:path*", "/profile", "/login", "/register"],
};
