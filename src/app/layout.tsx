import type { Metadata } from "next";
import { IBM_Plex_Mono, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getDocument } from "@/lib/content";
import "./globals.css";

const sans = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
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
  const site = await getDocument("site");
  return {
    title: {
      default: site.legalName,
      template: `%s · ${site.legalName}`,
    },
    description: site.tagline,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getDocument("site");
  return (
    <html lang="zh-CN">
      <body className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
        <a className="skip" href="#main">
          跳到正文
        </a>
        <div className="sample-bar">
          <p>{site.sampleNotice}</p>
        </div>
        <SiteHeader site={site} />
        <div id="main">{children}</div>
        <SiteFooter site={site} />
      </body>
    </html>
  );
}
