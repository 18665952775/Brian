import { LocaleLink } from "@/components/LocaleLink";
import type { Catalog, SiteContent } from "@/content/types";
import type { UiCopy } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { productTree } from "@/lib/products";

export function SiteFooter({
  site,
  locale,
  copy,
  catalog,
}: {
  site: SiteContent;
  locale: Locale;
  copy: UiCopy;
  catalog: Catalog;
}) {
  const siteLinks = [
    { href: "/cases", label: copy.cases },
    { href: "/insights", label: copy.insights },
    { href: "/about", label: copy.aboutTitle },
    { href: "/contact", label: copy.bookDemo },
    { href: "/studio", label: copy.studio },
  ];

  return (
    <footer className="site-footer" data-locale={locale}>
      <div className="footer-inner">
        <div className="footer-brand-col">
          <p className="footer-brand">
            <img src="/brand/logo.svg" alt="" width={32} height={32} />
            <span>{site.shortName}</span>
          </p>
          <p className="footer-legal">{site.legalName}</p>
          <p>{site.tagline}</p>
          <p className="footer-note">{site.footerNote}</p>
        </div>
        <nav className="footer-col footer-products" aria-label={copy.footerProducts}>
          <p className="footer-heading">{copy.footerProducts}</p>
          <ul className="footer-links">
            {productTree(catalog.products).map(({ system: item }) => (
              <li key={item.slug}>
                <LocaleLink href={`/products/${item.slug}`}>{item.name}</LocaleLink>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer-col footer-solutions" aria-label={copy.footerSolutions}>
          <p className="footer-heading">{copy.footerSolutions}</p>
          <ul className="footer-links">
            {catalog.solutions.map((item) => (
              <li key={item.slug}>
                <LocaleLink href={`/solutions/${item.slug}`}>{item.name}</LocaleLink>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer-col footer-site" aria-label={copy.footerSite}>
          <p className="footer-heading">{copy.footerSite}</p>
          <ul className="footer-links">
            {siteLinks.map((item) => (
              <li key={item.href}>
                <LocaleLink href={item.href}>{item.label}</LocaleLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-col footer-contact">
          <p className="footer-heading">{copy.footerContact}</p>
          <p>{site.contactPhone}</p>
          <p>{site.contactEmail}</p>
          <p>{site.contactAddress}</p>
          <p>{site.contactHours}</p>
        </div>
      </div>
    </footer>
  );
}
