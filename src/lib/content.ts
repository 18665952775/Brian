import { cache } from "react";
import { DOCUMENT_KEYS, type Catalog, type DocumentKey } from "@/content/types";
import seed from "@/content/seed.json";
import seedEn from "@/content/seed.en.json";
import { sql } from "@/lib/db";
import type { Locale } from "@/lib/locales";
import { documentLocaleKey } from "@/lib/validate";

const fallback = seed as Catalog;
const fallbackEn = seedEn as Catalog;
const catalogMemo = globalThis as unknown as {
  siteCatalog?: Partial<Record<Locale, { version: string; catalog: Catalog }>>;
};

export function clearCatalogCache() {
  catalogMemo.siteCatalog = undefined;
}

async function readCatalog(locale: Locale): Promise<Catalog> {
  // Other server instances and migrations write too, so reuse the copy only while the table is unchanged.
  const [stamp] = await sql<{ version: string }>(
    "select count(*)::text || ':' || coalesce(max(updated_at)::text, '') as version from site_documents",
  );
  const version = stamp?.version ?? "";
  const cached = catalogMemo.siteCatalog?.[locale];
  if (cached && cached.version === version) return cached.catalog;
  const rows = await sql<{ key: string; value: unknown }>("select key, value from site_documents");
  const map = new Map(rows.map((row) => [row.key, row.value]));
  const base = locale === "en" ? fallbackEn : fallback;
  const catalog = { ...base };
  for (const key of DOCUMENT_KEYS) {
    const stored = map.get(documentLocaleKey(key, locale));
    const chinese = map.get(key);
    const value = stored ?? (locale === "en" ? undefined : chinese);
    if (value !== undefined) {
      (catalog as Record<string, unknown>)[key] = value;
    }
  }
  if (locale === "en") {
    const chineseSite = (map.get("site") as Catalog["site"] | undefined) ?? fallback.site;
    catalog.site = { ...catalog.site, legalName: chineseSite.legalName };
    catalog.about = { ...catalog.about, headline: chineseSite.legalName };
  }
  catalogMemo.siteCatalog = { ...catalogMemo.siteCatalog, [locale]: { version, catalog } };
  return catalog;
}

export const getCatalog = cache(async (locale: Locale = "zh"): Promise<Catalog> => readCatalog(locale));

export const getPublicCatalog = cache(async (): Promise<Catalog> => {
  const { getLocale } = await import("@/lib/locale");
  return getCatalog(await getLocale());
});

export async function getDocument<K extends DocumentKey>(key: K, locale: Locale = "zh"): Promise<Catalog[K]> {
  const rows = await sql<{ value: Catalog[K] }>("select value from site_documents where key = $1", [
    documentLocaleKey(key, locale),
  ]);
  if (rows[0]?.value !== undefined) return rows[0].value;
  return (locale === "en" ? fallbackEn : fallback)[key];
}

export async function saveDocument(key: DocumentKey, value: unknown, locale: Locale = "zh"): Promise<void> {
  await sql(
    `insert into site_documents (key, value, updated_at)
     values ($1, $2::jsonb, now())
     on conflict (key) do update set value = excluded.value, updated_at = now()`,
    [documentLocaleKey(key, locale), JSON.stringify(value)],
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
  kind: string;
  notify_status: string;
  created_at: string;
};

export async function listDemoRequests(): Promise<DemoRequest[]> {
  return sql<DemoRequest>(
    `select id, company, contact_name, phone, email, industry, message, kind, notify_status, created_at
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
  kind: string;
  notifyStatus: string;
  downloadToken: string;
}): Promise<void> {
  await sql(
    `insert into demo_requests (company, contact_name, phone, email, industry, message, kind, notify_status, download_token)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      input.company,
      input.contactName,
      input.phone,
      input.email,
      input.industry,
      input.message,
      input.kind,
      input.notifyStatus,
      input.downloadToken,
    ],
  );
}

export async function findDownload(token: string): Promise<boolean> {
  if (token === "") return false;
  const rows = await sql<{ id: string }>(
    "select id from demo_requests where download_token = $1 and kind = 'download' limit 1",
    [token],
  );
  return rows.length > 0;
}

export async function exportDocuments() {
  return sql<{ key: string; value: unknown; updated_at: string }>(
    "select key, value, updated_at from site_documents order by key",
  );
}
