import { cookies } from "next/headers";

export type Locale = "zh" | "en";

export const LOCALE_COOKIE = "site_locale";

export async function getLocale(): Promise<Locale> {
  const jar = await cookies();
  return jar.get(LOCALE_COOKIE)?.value === "en" ? "en" : "zh";
}
