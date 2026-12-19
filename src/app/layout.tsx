import type { Metadata } from "next";
import { IBM_Plex_Mono, Noto_Sans_SC } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale, localeInfo } from "@/lib/locale";
import "./globals.css";

const sans = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const catalog = await getPublicCatalog();
  return {
    title: {
      default: catalog.site.legalName,
      template: `%s · ${catalog.site.legalName}`,
    },
    description: catalog.site.tagline,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const catalog = await getPublicCatalog();
  const copy = getUi(locale);
  return (
    <html lang={localeInfo(locale).htmlLang}>
      <body className={`${sans.variable} ${mono.variable}`}>
        <a className="skip" href="#main">
          {copy.skip}
        </a>
        <SiteHeader
          site={catalog.site}
          locale={locale}
          childrenByHref={{
            "/products": catalog.products.map((item) => ({
              href: `/products/${item.slug}`,
              label: item.name,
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
