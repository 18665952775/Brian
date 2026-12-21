import { LocaleLink } from "@/components/LocaleLink";
import type { Catalog, SiteContent } from "@/content/types";
import type { UiCopy } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";

export function SiteFooter({
  site,
  copy,
  catalog,
}: {
  site: SiteContent;
  locale: Locale;
  copy: UiCopy;
  catalog: Catalog;
}) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-brand">
            <img src="/brand/logo.svg" alt="" width={32} height={32} />
            <span>{site.shortName}</span>
          </p>
          <p className="footer-legal">{site.legalName}</p>
          <p>{site.tagline}</p>
          <p>{site.footerNote}</p>
        </div>
        <div>
          <p className="footer-heading">{copy.footerProducts}</p>
          {catalog.products.map((item) => (
            <p key={item.slug}>
              <LocaleLink href={`/products/${item.slug}`}>{item.name}</LocaleLink>
            </p>
          ))}
        </div>
        <div>
          <p className="footer-heading">{copy.footerSolutions}</p>
          {catalog.solutions.map((item) => (
            <p key={item.slug}>
              <LocaleLink href={`/solutions/${item.slug}`}>{item.name}</LocaleLink>
            </p>
          ))}
          <p className="footer-heading">{copy.footerSite}</p>
          <p>
            <LocaleLink href="/cases">{copy.cases}</LocaleLink>
          </p>
          <p>
            <LocaleLink href="/insights">{copy.insights}</LocaleLink>
          </p>
          <p>
            <LocaleLink href="/about">{copy.aboutTitle}</LocaleLink>
          </p>
          <p>
            <LocaleLink href="/contact">{copy.bookDemo}</LocaleLink>
          </p>
        </div>
        <div>
          <p className="footer-heading">{copy.footerContact}</p>
          <p>{site.contactPhone}</p>
          <p>{site.contactEmail}</p>
          <p>{site.contactAddress}</p>
          <p>{site.contactHours}</p>
          <p>
            <LocaleLink href="/studio">{copy.studio}</LocaleLink>
          </p>
        </div>
      </div>
    </footer>
  );
}
