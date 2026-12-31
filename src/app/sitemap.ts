import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/content";
import { productTree } from "@/lib/products";
import { siteUrl } from "@/lib/site-url";

// Migrations run after the build, so the sitemap must be read at request time.
export const dynamic = "force-dynamic";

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
    ...productTree(catalog.products).flatMap(({ system, modules }) =>
      [system, ...modules].map((item) => `/products/${item.slug}`),
    ),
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
