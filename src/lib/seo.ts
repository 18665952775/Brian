import type { Metadata } from "next";
import { getPublicCatalog } from "@/lib/content";
import { getLocale } from "@/lib/locale";
import { absoluteUrl, siteUrl } from "@/lib/site-url";

export async function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Promise<Metadata> {
  const locale = await getLocale();
  const catalog = await getPublicCatalog();
  const zhPath = input.path;
  const enPath = input.path === "/" ? "/en" : `/en${input.path}`;
  const canonical = locale === "en" ? enPath : zhPath;
  const description = input.description.trim() || catalog.site.tagline;
  const image = absoluteUrl("/images/digital-workshop.webp");

  return {
    metadataBase: new URL(siteUrl()),
    title: input.title,
    description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": zhPath,
        en: enPath,
      },
    },
    openGraph: {
      title: input.title,
      description,
      url: canonical,
      siteName: catalog.site.legalName,
      locale: locale === "en" ? "en_US" : "zh_CN",
      type: "website",
      images: [{ url: image, width: 1280, height: 720, alt: catalog.site.legalName }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description,
      images: [image],
    },
  };
}
