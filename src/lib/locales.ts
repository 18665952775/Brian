export const locales = [
  { id: "zh", label: "中文", htmlLang: "zh-CN" },
  { id: "en", label: "English", htmlLang: "en" },
] as const;

export type Locale = (typeof locales)[number]["id"];

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((item) => item.id === value);
}

export function localeInfo(id: Locale) {
  return locales.find((item) => item.id === id) ?? locales[0];
}
