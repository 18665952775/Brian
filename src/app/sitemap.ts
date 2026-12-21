import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await getCatalog();
  const base = siteUrl();
  const paths = [
    "/",
    "/products",
    "/solutions",
    "/cases",
    "/insights",
    "/about",
    "/contact",
    "/search",
    ...catalog.products.map((item) => `/products/${item.slug}`),
    ...catalog.solutions.map((item) => `/solutions/${item.slug}`),
    ...catalog.cases.map((item) => `/cases/${item.slug}`),
    ...catalog.insights.map((item) => `/insights/${item.slug}`),
  ];

  return paths.flatMap((path) => {
    const zh = path === "/" ? base : `${base}${path}`;
    const en = path === "/" ? `${base}/en` : `${base}/en${path}`;
    return [
      { url: zh, alternates: { languages: { "zh-CN": zh, en } } },
      { url: en, alternates: { languages: { "zh-CN": zh, en } } },
    ];
  });
}
