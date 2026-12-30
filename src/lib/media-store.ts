import { sql } from "@/lib/db";
import type { Product } from "@/content/types";
import { homeModuleSlot, photos, productPhoto, type PhotoRef } from "@/lib/media";
import { findProduct } from "@/lib/products";

export type MediaSlot = {
  slot: string;
  label: string;
  fallback: PhotoRef;
};

export const MEDIA_SLOTS: MediaSlot[] = [
  { slot: "hero.0", label: "首页轮播 1", fallback: photos.digitalWorkshop },
  { slot: "hero.1", label: "首页轮播 2", fallback: photos.bigData },
  { slot: "hero.2", label: "首页轮播 3", fallback: photos.iot },
  { slot: "hero.3", label: "首页轮播 4", fallback: photos.agv },
  { slot: "page.products", label: "产品页首图", fallback: photos.line },
  { slot: "page.solutions", label: "方案页首图", fallback: photos.factory },
  { slot: "page.cases", label: "案例页首图", fallback: photos.kitting },
  { slot: "page.insights", label: "资讯页首图", fallback: photos.desk },
  { slot: "page.about", label: "关于页首图", fallback: photos.factory },
  { slot: "page.contact", label: "演示页首图", fallback: photos.desk },
];

export function slotFallback(slot: string): PhotoRef {
  return MEDIA_SLOTS.find((item) => item.slot === slot)?.fallback ?? photos.factory;
}

export async function latestMedia(slot: string): Promise<PhotoRef | null> {
  const rows = await sql<{ id: string; width: number; height: number }>(
    `select id, width, height from media_files where slot = $1 order by created_at desc limit 1`,
    [slot],
  );
  const row = rows[0];
  if (!row) return null;
  const fallback = slotFallback(slot);
  return {
    src: `/api/media/${row.id}`,
    fallback: `/api/media/${row.id}`,
    srcSet: `/api/media/${row.id}`,
    alt: fallback.alt,
    width: row.width,
    height: row.height,
  };
}

export async function photoForSlot(slot: string, fallback = slotFallback(slot)): Promise<PhotoRef> {
  return (await latestMedia(slot)) ?? fallback;
}

/** A system without its own upload keeps the image uploaded for a module folded into it. */
export async function productImage(products: Product[], slug: string, place: "home" | "product"): Promise<PhotoRef> {
  const found = findProduct(products, slug);
  const folded = found?.kind === "system" ? found.node.merged.map((item) => item.slug) : [];
  const fallback = productPhoto(slug);
  for (const candidate of [slug, ...folded]) {
    const stored = await latestMedia(place === "home" ? homeModuleSlot(candidate) : `product.${candidate}`);
    if (stored) return { ...stored, alt: fallback.alt };
  }
  return fallback;
}

export async function listLatestMedia() {
  const rows = await sql<{ slot: string; id: string; width: number; height: number; created_at: string }>(
    `select distinct on (slot) slot, id, width, height, created_at
     from media_files
     order by slot, created_at desc`,
  );
  return rows;
}
