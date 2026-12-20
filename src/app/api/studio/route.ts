import { revalidatePath } from "next/cache";
import { requireIdentity } from "../../../../cursor/identity";
import { getCatalog, isDocumentKey, saveDocument } from "@/lib/content";

function refuseAutomated(identity: { kind: string }): Response | null {
  if (identity.kind === "key") {
    return Response.json({ error: "自动调用不能修改站点内容。" }, { status: 403 });
  }
  return null;
}

export async function GET(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  const blocked = refuseAutomated(identity);
  if (blocked) return blocked;
  const catalog = await getCatalog();
  return Response.json(catalog, { headers: { "cache-control": "private, no-store" } });
}

export async function PUT(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  const blocked = refuseAutomated(identity);
  if (blocked) return blocked;

  let body: { key?: string; value?: unknown };
  try {
    body = (await request.json()) as { key?: string; value?: unknown };
  } catch {
    return Response.json({ error: "请求格式不正确。" }, { status: 400 });
  }

  if (!body.key || !isDocumentKey(body.key) || body.value === undefined) {
    return Response.json({ error: "缺少可保存的内容项。" }, { status: 400 });
  }

  const encoded = JSON.stringify(body.value);
  if (encoded.length > 200_000) {
    return Response.json({ error: "内容过长。" }, { status: 400 });
  }

  await saveDocument(body.key, body.value);
  revalidatePath("/", "layout");
  return Response.json({ ok: true }, { headers: { "cache-control": "private, no-store" } });
}
