"use client";

import { useEffect, useId, useRef, useState } from "react";
import { locales, type Locale } from "@/lib/locales";

export function HeaderTools({
  locale,
  searchLabel,
  langLabel,
  onSwitch,
}: {
  locale: Locale;
  searchLabel: string;
  langLabel: string;
  onSwitch?: () => void;
}) {
  const menuId = useId();
  const searchId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [pending, setPending] = useState(false);
  const [open, setOpen] = useState(false);
  const current = locales.find((item) => item.id === locale) ?? locales[0];

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function switchLocale(next: Locale) {
    setOpen(false);
    if (next === locale || pending) return;
    setPending(true);
    try {
      await fetch("/api/locale", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ locale: next }),
      });
      onSwitch?.();
      const path = window.location.pathname;
      const bare = path === "/en" || path.startsWith("/en/") ? path.slice(3) || "/" : path;
      const nextPath = next === "en" ? (bare === "/" ? "/en" : `/en${bare}`) : bare;
      window.location.href = `${nextPath}${window.location.search}`;
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="header-tools">
      <form
        className="header-search"
        action={locale === "en" ? "/en/search" : "/search"}
        method="get"
        role="search"
        onSubmit={() => onSwitch?.()}
      >
        <label className="sr-only" htmlFor={searchId}>
          {searchLabel}
        </label>
        <input id={searchId} name="q" type="search" placeholder={searchLabel} autoComplete="off" />
        <button type="submit" aria-label={searchLabel}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M16 16.5 20.5 21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </form>
      <div className="lang-menu" ref={rootRef}>
        <button
          className="lang-menu-button"
          type="button"
          aria-label={langLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={menuId}
          disabled={pending}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{current.label}</span>
          <span aria-hidden="true">▾</span>
        </button>
        {open ? (
          <ul className="lang-menu-list" id={menuId} role="listbox" aria-label={langLabel}>
            {locales.map((item) => (
              <li key={item.id} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={item.id === locale}
                  onClick={() => switchLocale(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
