"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HeaderTools } from "@/components/HeaderTools";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/lib/locale";

export function SiteHeader({
  site,
  locale,
  labels,
}: {
  site: SiteContent;
  locale: Locale;
  labels: {
    menuOpen: string;
    menuClose: string;
    navLabel: string;
    search: string;
    searchPlaceholder: string;
    searchSubmit: string;
    langLabel: string;
    langZh: string;
    langEn: string;
  };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <img className="brand-logo" src="/brand/logo.svg" alt="" width={44} height={44} />
          <span className="brand-mark">{site.shortName}</span>
          <span className="brand-sub">{site.productLine}</span>
        </Link>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? labels.menuClose : labels.menuOpen}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label={labels.navLabel}>
          {site.nav.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const cta = item.href === "/contact";
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cta ? "nav-cta" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="nav-tools">
            <HeaderTools
              locale={locale}
              searchId="site-search-menu"
              searchLabel={labels.search}
              searchPlaceholder={labels.searchPlaceholder}
              searchSubmit={labels.searchSubmit}
              langLabel={labels.langLabel}
              langZh={labels.langZh}
              langEn={labels.langEn}
              onSwitch={() => setOpen(false)}
            />
          </div>
        </nav>
        <div className="header-tools-desktop">
          <HeaderTools
            locale={locale}
            searchId="site-search"
            searchLabel={labels.search}
            searchPlaceholder={labels.searchPlaceholder}
            searchSubmit={labels.searchSubmit}
            langLabel={labels.langLabel}
            langZh={labels.langZh}
            langEn={labels.langEn}
          />
        </div>
      </div>
    </header>
  );
}
