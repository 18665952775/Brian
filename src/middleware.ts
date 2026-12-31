import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isLocale } from "@/lib/locales";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const englishPath = pathname === "/en" || pathname.startsWith("/en/");
  // The /en rewrite re-enters middleware on the bare path. Keep the locale already chosen.
  const carried = request.headers.get("x-site-locale") ?? "";
  const locale = isLocale(carried) ? carried : englishPath ? "en" : "zh";
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-site-locale", locale);

  if (!englishPath) {
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.cookies.set("site_locale", locale, { path: "/", sameSite: "lax", maxAge: 31536000 });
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
