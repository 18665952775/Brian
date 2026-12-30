import { cache } from "react";
import { cookies } from "next/headers";
import { isLocale, type Locale } from "@/lib/locales";

export type { Locale };
export { locales, localeInfo } from "@/lib/locales";

export const LOCALE_COOKIE = "site_locale";

export const getLocale = cache(async (): Promise<Locale> => {
  const jar = await cookies();
  const value = jar.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : "zh";
});
