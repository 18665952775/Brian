import Link from "next/link";
import type { ComponentProps } from "react";
import { getLocale } from "@/lib/locale";
import { localeHref } from "@/lib/paths";

export async function LocaleLink({ href, ...props }: ComponentProps<typeof Link>) {
  const locale = await getLocale();
  const target = typeof href === "string" ? localeHref(locale, href) : href;
  return <Link href={target} {...props} />;
}
