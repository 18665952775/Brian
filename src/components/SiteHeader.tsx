"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { SiteContent } from "@/content/types";

export function SiteHeader({ site }: { site: SiteContent }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark-icon" aria-hidden="true">
            <span />
          </span>
          <span className="brand-copy">
            <span className="brand-mark">{site.shortName}</span>
            <span className="brand-sub">{site.productLine} · 制造执行</span>
          </span>
        </Link>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "关闭" : "目录"}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="主导航">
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
        </nav>
      </div>
    </header>
  );
}
