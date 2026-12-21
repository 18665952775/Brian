import type { Locale } from "@/lib/locales";

export function barePath(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  return pathname;
}

export function localeHref(locale: Locale, href: string): string {
  if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("#")) return href;
  const path = href.startsWith("/") ? href : `/${href}`;
  if (path === "/studio" || path.startsWith("/studio/") || path.startsWith("/api/")) return path;
  if (locale !== "en") return path;
  return path === "/" ? "/en" : `/en${path}`;
}
