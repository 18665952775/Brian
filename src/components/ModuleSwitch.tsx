"use client";

import Link from "next/link";
import { useState } from "react";
import type { PhotoRef } from "@/lib/media";
import { localeHref } from "@/lib/paths";
import type { Locale } from "@/lib/locales";

export type ModuleSwitchItem = {
  slug: string;
  name: string;
  short: string;
  full: string;
  summary: string;
  links: { label: string; href: string }[];
  photo: PhotoRef;
};

export function ModuleSwitch({
  title,
  tabLabel,
  entryLabel,
  sampleLabel,
  locale,
  items,
}: {
  title: string;
  tabLabel: string;
  entryLabel: string;
  sampleLabel: string;
  locale: Locale;
  items: ModuleSwitchItem[];
}) {
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];
  if (!current) return null;

  return (
    <section className="module-switch">
      <div className="module-switch-inner">
        <h2>{title}</h2>
        <div className="module-switch-tabs" role="tablist" aria-label={tabLabel}>
          {items.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              id={`module-tab-${item.slug}`}
              aria-selected={index === active}
              aria-controls="module-switch-panel"
              tabIndex={index === active ? 0 : -1}
              className={index === active ? "is-active" : undefined}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                event.preventDefault();
                const next =
                  event.key === "ArrowRight"
                    ? (index + 1) % items.length
                    : (index - 1 + items.length) % items.length;
                setActive(next);
                const tab = document.getElementById(`module-tab-${items[next].slug}`);
                tab?.focus();
              }}
            >
              <span className="module-tab-short">{item.short}</span>
              {item.full ? <span className="module-tab-full">{item.full}</span> : null}
            </button>
          ))}
        </div>
        <div
          className="module-switch-panel"
          id="module-switch-panel"
          role="tabpanel"
          aria-labelledby={`module-tab-${current.slug}`}
        >
          <div className="module-switch-copy">
            <h3>{current.name}</h3>
            <p>{current.summary}</p>
            <nav className="module-switch-links" aria-label={entryLabel}>
              {current.links.map((link) => (
                <Link key={link.label} href={localeHref(locale, link.href)} prefetch>
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link className="module-switch-entry" href={localeHref(locale, `/products/${current.slug}`)} prefetch>
              {entryLabel} →
            </Link>
          </div>
          <figure className="photo module-switch-photo">
            <img
              src={current.photo.fallback ?? current.photo.src}
              srcSet={current.photo.srcSet}
              sizes="(max-width: 860px) 100vw, 640px"
              alt={current.photo.alt}
              width={current.photo.width}
              height={current.photo.height}
              decoding="async"
              style={current.photo.focus ? { objectPosition: current.photo.focus } : undefined}
            />
            <figcaption>{sampleLabel}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
