"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/locale";

export function HeaderTools({
  locale,
  searchId,
  searchLabel,
  searchPlaceholder,
  searchSubmit,
  langLabel,
  langZh,
  langEn,
  onSwitch,
}: {
  locale: Locale;
  searchId: string;
  searchLabel: string;
  searchPlaceholder: string;
  searchSubmit: string;
  langLabel: string;
  langZh: string;
  langEn: string;
  onSwitch?: () => void;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function switchLocale(next: Locale) {
    if (next === locale || pending) return;
    setPending(true);
    try {
      await fetch("/api/locale", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ locale: next }),
      });
      onSwitch?.();
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="header-tools">
      <form className="header-search" action="/search" method="get" role="search">
        <label className="sr-only" htmlFor={searchId}>
          {searchLabel}
        </label>
        <input id={searchId} name="q" type="search" placeholder={searchPlaceholder} />
        <button type="submit">{searchSubmit}</button>
      </form>
      <div className="lang-switch" role="group" aria-label={langLabel}>
        <button type="button" aria-pressed={locale === "zh"} onClick={() => switchLocale("zh")}>
          {langZh}
        </button>
        <button type="button" aria-pressed={locale === "en"} onClick={() => switchLocale("en")}>
          {langEn}
        </button>
      </div>
    </div>
  );
}
