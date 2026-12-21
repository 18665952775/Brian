import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const english = pathname === "/en" || pathname.startsWith("/en/");
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-site-locale", english ? "en" : "zh");

  if (!english) {
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.cookies.set("site_locale", "zh", { path: "/", sameSite: "lax", maxAge: 31536000 });
    return response;
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/en" ? "/" : pathname.slice(3);
  const response = NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  response.cookies.set("site_locale", "en", { path: "/", sameSite: "lax", maxAge: 31536000 });
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|brand/|api/).*)"],
};
