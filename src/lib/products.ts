import type { Product } from "@/content/types";

export type ProductSystem = {
  system: Product;
  /** Modules with their own detail page. */
  modules: Product[];
  /** Modules folded into the system page. */
  merged: Product[];
};

export const DEFAULT_SYSTEM = "mes";

export function productTree(products: Product[]): ProductSystem[] {
  const roots = products.filter((item) => !item.parent);
  if (roots.length === 0) return products.map((system) => ({ system, modules: [], merged: [] }));
  const tree = roots.map((system) => ({ system, modules: [], merged: [] }) as ProductSystem);
  const bySlug = new Map(tree.map((node) => [node.system.slug, node]));
  const fallback = bySlug.get(DEFAULT_SYSTEM) ?? tree[0];
  for (const item of products) {
    if (!item.parent) continue;
    const node = bySlug.get(item.parent);
    if (node && item.merged) node.merged.push(item);
    else (node ?? fallback).modules.push(item);
  }
  return tree;
}

export function findProduct(products: Product[], slug: string) {
  for (const node of productTree(products)) {
    if (node.system.slug === slug) return { item: node.system, node, kind: "system" as const };
    const child = node.modules.find((item) => item.slug === slug);
    if (child) return { item: child, node, kind: "module" as const };
    const folded = node.merged.find((item) => item.slug === slug);
    if (folded) return { item: folded, node, kind: "merged" as const };
  }
  return null;
}

/** Splits "MES（制造执行系统）" or "MES (Manufacturing Execution)" into its two parts. */
export function splitSystemName(name: string): { short: string; full: string } {
  const match = name.match(/^(.+?)\s*[（(]([^（()）]+)[）)]$/);
  return match ? { short: match[1].trim(), full: match[2].trim() } : { short: name, full: "" };
}
