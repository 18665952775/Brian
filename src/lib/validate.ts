import { DOCUMENT_KEYS, type DocumentKey } from "@/content/types";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function text(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length > max) return null;
  return trimmed;
}

function textList(value: unknown, maxItems: number, maxLen: number): string[] | null {
  if (!Array.isArray(value) || value.length > maxItems) return null;
  const items: string[] = [];
  for (const item of value) {
    const next = text(item, maxLen);
    if (next === null) return null;
    items.push(next);
  }
  return items;
}

function record(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function slugOf(value: unknown): string | null {
  const slug = text(value, 80);
  if (!slug || !SLUG.test(slug)) return null;
  return slug;
}

function intro(value: unknown) {
  const item = record(value);
  if (!item) return null;
  const kicker = text(item.kicker, 80);
  const headline = text(item.headline, 160);
  const lead = text(item.lead, 600);
  if (kicker === null || headline === null || lead === null) return null;
  return { kicker, headline, lead };
}

function site(value: unknown) {
  const item = record(value);
  if (!item || !Array.isArray(item.nav) || item.nav.length > 12) return null;
  const fields = {
    legalName: text(item.legalName, 80),
    shortName: text(item.shortName, 40),
    productLine: text(item.productLine, 40),
    tagline: text(item.tagline, 200),
    sampleNotice: text(item.sampleNotice, 200),
    contactPhone: text(item.contactPhone, 40),
    contactEmail: text(item.contactEmail, 120),
    contactAddress: text(item.contactAddress, 160),
    contactHours: text(item.contactHours, 80),
    footerNote: text(item.footerNote, 240),
  };
  if (Object.values(fields).some((field) => field === null) || !fields.legalName) return null;
  const nav = [];
  for (const entry of item.nav) {
    const row = record(entry);
    const href = text(row?.href, 80);
    const label = text(row?.label, 40);
    if (!href || !label || !href.startsWith("/")) return null;
    nav.push({ href, label });
  }
  return { ...fields, nav };
}

function home(value: unknown) {
  const item = record(value);
  if (!item) return null;
  const base = {
    kicker: text(item.kicker, 80),
    headline: text(item.headline, 160),
    lead: text(item.lead, 600),
    primaryCta: text(item.primaryCta, 40),
    secondaryCta: text(item.secondaryCta, 40),
    stripLabel: text(item.stripLabel, 80),
    closingTitle: text(item.closingTitle, 120),
    closingBody: text(item.closingBody, 600),
  };
  if (Object.values(base).some((field) => field === null)) return null;
  if (!Array.isArray(item.stripRows) || !Array.isArray(item.metrics) || !Array.isArray(item.principles)) return null;
  const stripRows = [];
  for (const entry of item.stripRows.slice(0, 12)) {
    const row = record(entry);
    const code = text(row?.code, 40);
    const station = text(row?.station, 40);
    const state = text(row?.state, 40);
    if (code === null || station === null || state === null) return null;
    stripRows.push({ code, station, state });
  }
  const metrics = [];
  for (const entry of item.metrics.slice(0, 8)) {
    const row = record(entry);
    const metricValue = text(row?.value, 40);
    const label = text(row?.label, 80);
    if (metricValue === null || label === null) return null;
    metrics.push({ value: metricValue, label });
  }
  const principles = [];
  for (const entry of item.principles.slice(0, 8)) {
    const row = record(entry);
    const code = text(row?.code, 20);
    const title = text(row?.title, 80);
    const body = text(row?.body, 400);
    if (code === null || title === null || body === null) return null;
    principles.push({ code, title, body });
  }
  return { ...base, stripRows, metrics, principles };
}

function about(value: unknown) {
  const item = record(value);
  if (!item) return null;
  const kicker = text(item.kicker, 80);
  const headline = text(item.headline, 160);
  const lead = text(item.lead, 600);
  if (kicker === null || headline === null || lead === null) return null;
  if (!Array.isArray(item.sections) || !Array.isArray(item.facts)) return null;
  const sections = [];
  for (const entry of item.sections.slice(0, 12)) {
    const row = record(entry);
    const title = text(row?.title, 80);
    const body = text(row?.body, 800);
    if (title === null || body === null) return null;
    sections.push({ title, body });
  }
  const facts = [];
  for (const entry of item.facts.slice(0, 12)) {
    const row = record(entry);
    const label = text(row?.label, 40);
    const fact = text(row?.value, 160);
    if (label === null || fact === null) return null;
    facts.push({ label, value: fact });
  }
  return { kicker, headline, lead, sections, facts };
}

function contactPage(value: unknown) {
  const item = record(value);
  if (!item) return null;
  const kicker = text(item.kicker, 80);
  const headline = text(item.headline, 160);
  const lead = text(item.lead, 600);
  const formNote = text(item.formNote, 400);
  if (kicker === null || headline === null || lead === null || formNote === null) return null;
  return { kicker, headline, lead, formNote };
}

function products(value: unknown) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 60) return null;
  const items = [];
  const slugs = new Set<string>();
  for (const entry of value) {
    const row = record(entry);
    const slug = slugOf(row?.slug);
    const code = text(row?.code, 20);
    const name = text(row?.name, 60);
    const summary = text(row?.summary, 240);
    const body = text(row?.body, 2000);
    const capabilities = textList(row?.capabilities, 12, 40);
    const outcomes = textList(row?.outcomes, 12, 80);
    if (!slug || code === null || !name || summary === null || body === null || !capabilities || !outcomes) return null;
    if (slugs.has(slug)) return null;
    const parent = row?.parent === undefined || row.parent === "" ? "" : slugOf(row.parent);
    if (parent === null) return null;
    slugs.add(slug);
    items.push({
      slug,
      code,
      name,
      summary,
      body,
      capabilities,
      outcomes,
      ...(parent ? { parent, ...(row?.merged === true ? { merged: true } : {}) } : {}),
    });
  }
  const systems = new Set(items.filter((item) => !("parent" in item)).map((item) => item.slug));
  if (systems.size === 0) return null;
  if (items.some((item) => "parent" in item && !systems.has(item.parent as string))) return null;
  return items;
}

function solutions(value: unknown) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 20) return null;
  const items = [];
  const slugs = new Set<string>();
  for (const entry of value) {
    const row = record(entry);
    const slug = slugOf(row?.slug);
    const code = text(row?.code, 20);
    const name = text(row?.name, 40);
    const summary = text(row?.summary, 240);
    const body = text(row?.body, 2000);
    const pains = textList(row?.pains, 12, 80);
    const approach = textList(row?.approach, 12, 80);
    if (!slug || code === null || !name || summary === null || body === null || !pains || !approach) return null;
    if (slugs.has(slug)) return null;
    slugs.add(slug);
    items.push({ slug, code, name, summary, body, pains, approach });
  }
  return items;
}

function cases(value: unknown) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 30) return null;
  const items = [];
  const slugs = new Set<string>();
  for (const entry of value) {
    const row = record(entry);
    const slug = slugOf(row?.slug);
    const code = text(row?.code, 20);
    const title = text(row?.title, 80);
    const industry = text(row?.industry, 40);
    const location = text(row?.location, 40);
    const summary = text(row?.summary, 240);
    const challenge = text(row?.challenge, 800);
    const work = text(row?.work, 800);
    const result = text(row?.result, 800);
    if (!slug || [code, title, industry, location, summary, challenge, work, result].some((field) => field === null || field === "")) {
      return null;
    }
    if (slugs.has(slug)) return null;
    slugs.add(slug);
    items.push({ slug, code, title, industry, location, summary, challenge, work, result });
  }
  return items;
}

function insights(value: unknown) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 40) return null;
  const items = [];
  const slugs = new Set<string>();
  for (const entry of value) {
    const row = record(entry);
    const slug = slugOf(row?.slug);
    const date = text(row?.date, 20);
    const category = text(row?.category, 40);
    const title = text(row?.title, 80);
    const summary = text(row?.summary, 240);
    const body = text(row?.body, 4000);
    if (!slug || !date || category === null || !title || summary === null || body === null) return null;
    if (slugs.has(slug)) return null;
    slugs.add(slug);
    items.push({ slug, date, category, title, summary, body });
  }
  return items;
}

export function documentLocaleKey(key: DocumentKey, locale: "zh" | "en"): string {
  return locale === "en" ? `en.${key}` : key;
}

export function parseStoredKey(value: string): { key: DocumentKey; locale: "zh" | "en" } | null {
  const locale = value.startsWith("en.") ? "en" : "zh";
  const key = locale === "en" ? value.slice(3) : value;
  if (!(DOCUMENT_KEYS as readonly string[]).includes(key)) return null;
  return { key: key as DocumentKey, locale };
}

export function validateDocument(key: DocumentKey, value: unknown): unknown | null {
  if (key === "site") return site(value);
  if (key === "home") return home(value);
  if (key === "about") return about(value);
  if (key === "contactPage") return contactPage(value);
  if (key === "products") return products(value);
  if (key === "solutions") return solutions(value);
  if (key === "cases") return cases(value);
  if (key === "insights") return insights(value);
  return intro(value);
}
