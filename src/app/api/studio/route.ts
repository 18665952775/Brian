import { revalidatePath } from "next/cache";
import { requireIdentity } from "../../../../cursor/identity";
import { getCatalog, saveDocument } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/locales";
import { parseStoredKey, validateDocument } from "@/lib/validate";
import { viewerCanEdit } from "@/lib/viewer";

function refuse(identity: { kind: string }): Response | null {
  if (!viewerCanEdit(identity as never)) {
    return Response.json({ error: "当前身份不能修改站点内容。" }, { status: 403 });
  }
  return null;
}

export async function GET(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  const blocked = refuse(identity);
  if (blocked) return blocked;
  const localeParam = new URL(request.url).searchParams.get("locale") ?? "zh";
  const locale: Locale = isLocale(localeParam) ? localeParam : "zh";
  const catalog = await getCatalog(locale);
  return Response.json(catalog, { headers: { "cache-control": "private, no-store" } });
}

export async function PUT(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  const blocked = refuse(identity);
  if (blocked) return blocked;

  let body: { key?: string; value?: unknown; locale?: string };
  try {
    body = (await request.json()) as { key?: string; value?: unknown; locale?: string };
  } catch {
    return Response.json({ error: "请求格式不正确。" }, { status: 400 });
  }

  const parsed = body.key ? parseStoredKey(body.key) : null;
  const locale: Locale = body.locale && isLocale(body.locale) ? body.locale : parsed?.locale ?? "zh";
  if (!parsed || body.value === undefined) {
    return Response.json({ error: "缺少可保存的内容项。" }, { status: 400 });
  }

  const encoded = JSON.stringify(body.value);
  if (encoded.length > 200_000) {
    return Response.json({ error: "内容过长。" }, { status: 400 });
  }

  const clean = validateDocument(parsed.key, body.value);
  if (clean === null) {
    return Response.json({ error: "内容字段不完整或格式不正确。" }, { status: 400 });
  }

  await saveDocument(parsed.key, clean, locale);
  revalidatePath("/", "layout");
  return Response.json({ ok: true }, { headers: { "cache-control": "private, no-store" } });
}
