import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { productTree } from "@/lib/products";
import { getLocale, localeInfo } from "@/lib/locale";
import "./globals.css";

const sans = localFont({
  src: "../fonts/noto-sans-sc-latin.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

const mono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-latin-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const catalog = await getPublicCatalog();
  const locale = await getLocale();
  return {
    metadataBase: new URL((await import("@/lib/site-url")).siteUrl()),
    title: {
      default: catalog.site.legalName,
      template: `%s · ${catalog.site.legalName}`,
    },
    description: catalog.site.tagline,
    openGraph: {
      siteName: catalog.site.legalName,
      locale: locale === "en" ? "en_US" : "zh_CN",
      type: "website",
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const catalog = await getPublicCatalog();
  const copy = getUi(locale);
  return (
    <html lang={localeInfo(locale).htmlLang}>
      <body className={`${sans.variable} ${mono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: catalog.site.legalName,
              url: (await import("@/lib/site-url")).siteUrl(),
              telephone: catalog.site.contactPhone,
              email: catalog.site.contactEmail,
              address: catalog.site.contactAddress,
            }),
          }}
        />
        <a className="skip" href="#main">
          {copy.skip}
        </a>
        <SiteHeader
          site={catalog.site}
          locale={locale}
          childrenByHref={{
            "/products": productTree(catalog.products).map(({ system, modules }) => ({
              href: `/products/${system.slug}`,
              label: system.name,
              nested: modules.map((item) => `/products/${item.slug}`),
            })),
            "/solutions": catalog.solutions.map((item) => ({
              href: `/solutions/${item.slug}`,
              label: item.name,
            })),
            "/cases": catalog.cases.map((item) => ({
              href: `/cases/${item.slug}`,
              label: item.title,
            })),
            "/insights": catalog.insights.map((item) => ({
              href: `/insights/${item.slug}`,
              label: item.title,
            })),
          }}
          labels={{
            menuOpen: copy.menuOpen,
            menuClose: copy.menuClose,
            navLabel: copy.navLabel,
            search: copy.search,
            langLabel: copy.langLabel,
            submenu: copy.submenu,
          }}
        />
        <div id="main">{children}</div>
        <SiteFooter site={catalog.site} locale={locale} copy={copy} catalog={catalog} />
      </body>
    </html>
  );
}
