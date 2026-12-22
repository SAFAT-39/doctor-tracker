import { NextResponse, type NextRequest } from "next/server";

// A quick redirect for visitors with no session. It only checks that the cookie exists:
// the Express API is what verifies it.
export function proxy(request: NextRequest) {
  if (request.cookies.has("token")) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: ["/dashboard/:path*", "/doctors/:path*", "/patients/:path*"],
};
