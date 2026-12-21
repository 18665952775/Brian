import { isLocale, type Locale } from "@/lib/locales";

export async function studioLocale(searchParams: Promise<{ lang?: string }>): Promise<Locale> {
  const lang = (await searchParams).lang;
  return isLocale(lang) ? lang : "zh";
}
