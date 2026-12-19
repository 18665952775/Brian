import type { Metadata } from "next";
import { IBM_Plex_Mono, Noto_Sans_SC } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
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
    <html lang={locale === "en" ? "en" : "zh-CN"}>
      <body className={`${sans.variable} ${mono.variable}`}>
        <a className="skip" href="#main">
          {copy.skip}
        </a>
        <SiteHeader
          site={catalog.site}
          locale={locale}
          labels={{
            menuOpen: copy.menuOpen,
            menuClose: copy.menuClose,
            navLabel: copy.navLabel,
            search: copy.search,
            searchPlaceholder: copy.searchPlaceholder,
            searchSubmit: copy.searchSubmit,
            langLabel: copy.langLabel,
            langZh: copy.langZh,
            langEn: copy.langEn,
          }}
        />
        <div id="main">{children}</div>
        <SiteFooter site={catalog.site} locale={locale} copy={copy} catalog={catalog} />
      </body>
    </html>
  );
}
