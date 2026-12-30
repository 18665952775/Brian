"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HeaderTools } from "@/components/HeaderTools";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/lib/locale";
import { barePath, localeHref } from "@/lib/paths";

export type NavChild = { href: string; label: string; nested?: string[] };

export function SiteHeader({
  site,
  locale,
  childrenByHref,
  labels,
}: {
  site: SiteContent;
  locale: Locale;
  childrenByHref: Record<string, NavChild[]>;
  labels: {
    menuOpen: string;
    menuClose: string;
    navLabel: string;
    search: string;
    langLabel: string;
    submenu: string;
  };
}) {
  const pathname = barePath(usePathname());
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  function closeMenu() {
    setOpen(false);
    setExpanded(null);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href={localeHref(locale, "/")} prefetch onClick={closeMenu}>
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
            const children = childrenByHref[item.href] ?? [];
            const current =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const cta = item.href === "/contact";
            const submenuOpen = expanded === item.href;
            return (
              <div
                key={item.href}
                className={[
                  "nav-item",
                  children.length > 0 ? "has-sub" : "",
                  item.href === "/solutions" ? "nav-grid" : "",
                  item.href === "/products" ? "nav-systems" : "",
                  item.href === "/cases" || item.href === "/insights" ? "nav-wide" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <div className="nav-item-row">
                  <Link
                    href={localeHref(locale, item.href)}
                    prefetch
                    aria-current={current ? "page" : undefined}
                    className={cta ? "nav-cta" : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                  {children.length > 0 ? (
                    <button
                      className="nav-sub-toggle"
                      type="button"
                      aria-expanded={submenuOpen}
                      aria-controls={`nav-sub-${item.href.slice(1)}`}
                      aria-label={`${labels.submenu}：${item.label}`}
                      onClick={() => setExpanded((value) => (value === item.href ? null : item.href))}
                    >
                      <span aria-hidden="true">{submenuOpen ? "▴" : "▾"}</span>
                    </button>
                  ) : null}
                </div>
                {children.length > 0 ? (
                  <div
                    className={submenuOpen ? "nav-sub is-open" : "nav-sub"}
                    id={`nav-sub-${item.href.slice(1)}`}
                  >
                    {children.map((child) => (
                      <Link
                        key={child.href}
                        href={localeHref(locale, child.href)}
                        prefetch
                        aria-current={pathname === child.href || child.nested?.includes(pathname) ? "page" : undefined}
                        onClick={closeMenu}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
          <div className="nav-tools">
            <HeaderTools
              locale={locale}
              searchLabel={labels.search}
              langLabel={labels.langLabel}
              onSwitch={closeMenu}
            />
          </div>
        </nav>
        <div className="header-tools-desktop">
          <HeaderTools locale={locale} searchLabel={labels.search} langLabel={labels.langLabel} />
        </div>
      </div>
    </header>
  );
}
