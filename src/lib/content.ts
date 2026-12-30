import { cache } from "react";
import { DOCUMENT_KEYS, type Catalog, type DocumentKey } from "@/content/types";
import seed from "@/content/seed.json";
import { sql } from "@/lib/db";

const fallback = seed as Catalog;
const catalogMemo = globalThis as unknown as { siteCatalog?: Catalog };

export function clearCatalogCache() {
  catalogMemo.siteCatalog = undefined;
}

async function readCatalog(): Promise<Catalog> {
  if (catalogMemo.siteCatalog) return catalogMemo.siteCatalog;
  const rows = await sql<{ key: string; value: unknown }>("select key, value from site_documents");
  const map = new Map(rows.map((row) => [row.key, row.value]));
  const catalog = { ...fallback };
  for (const key of DOCUMENT_KEYS) {
    const value = map.get(key);
    if (value !== undefined) {
      (catalog as Record<string, unknown>)[key] = value;
    }
  }
  catalogMemo.siteCatalog = catalog;
  return catalog;
}

export const getCatalog = cache(readCatalog);

export const getPublicCatalog = cache(async (): Promise<Catalog> => {
  const { getLocale } = await import("@/lib/locale");
  const { localizeCatalog } = await import("@/lib/i18n");
  const locale = await getLocale();
  return localizeCatalog(await getCatalog(), locale);
});

export async function getDocument<K extends DocumentKey>(key: K): Promise<Catalog[K]> {
  const rows = await sql<{ value: Catalog[K] }>("select value from site_documents where key = $1", [key]);
  return rows[0]?.value ?? fallback[key];
}

export async function saveDocument(key: DocumentKey, value: unknown): Promise<void> {
  await sql(
    `insert into site_documents (key, value, updated_at)
     values ($1, $2::jsonb, now())
     on conflict (key) do update set value = excluded.value, updated_at = now()`,
    [key, JSON.stringify(value)],
  );
  clearCatalogCache();
}

export function isDocumentKey(value: string): value is DocumentKey {
  return (DOCUMENT_KEYS as readonly string[]).includes(value);
}

export type DemoRequest = {
  id: string;
  company: string;
  contact_name: string;
  phone: string;
  email: string;
  industry: string;
  message: string;
  created_at: string;
};

export async function listDemoRequests(): Promise<DemoRequest[]> {
  return sql<DemoRequest>(
    `select id, company, contact_name, phone, email, industry, message, created_at
     from demo_requests
     order by created_at desc
     limit 100`,
  );
}

export async function createDemoRequest(input: {
  company: string;
  contactName: string;
  phone: string;
  email: string;
  industry: string;
  message: string;
}): Promise<void> {
  await sql(
    `insert into demo_requests (company, contact_name, phone, email, industry, message)
     values ($1, $2, $3, $4, $5, $6)`,
    [input.company, input.contactName, input.phone, input.email, input.industry, input.message],
  );
}
