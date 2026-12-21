import { revalidatePath } from "next/cache";
import { requireIdentity } from "../../../../../cursor/identity";
import { exportDocuments, saveDocument } from "@/lib/content";
import { parseStoredKey, validateDocument } from "@/lib/validate";
import { viewerCanEdit } from "@/lib/viewer";

export async function GET(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (!viewerCanEdit(identity)) {
    return Response.json({ error: "当前身份不能导出内容。" }, { status: 403 });
  }
  const documents = await exportDocuments();
  return Response.json(
    { exportedAt: new Date().toISOString(), documents },
    {
      headers: {
        "cache-control": "private, no-store",
        "content-disposition": 'attachment; filename="site-content-backup.json"',
      },
    },
  );
}

export async function POST(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (!viewerCanEdit(identity)) {
    return Response.json({ error: "当前身份不能恢复内容。" }, { status: 403 });
  }
  let body: { documents?: { key?: string; value?: unknown }[] };
  try {
    body = (await request.json()) as { documents?: { key?: string; value?: unknown }[] };
  } catch {
    return Response.json({ error: "备份文件格式不正确。" }, { status: 400 });
  }
  if (!Array.isArray(body.documents) || body.documents.length > 40) {
    return Response.json({ error: "备份文件格式不正确。" }, { status: 400 });
  }
  for (const item of body.documents) {
    const parsed = item.key ? parseStoredKey(item.key) : null;
    if (!parsed) return Response.json({ error: "备份里有无法识别的内容项。" }, { status: 400 });
    const clean = validateDocument(parsed.key, item.value);
    if (clean === null) return Response.json({ error: "备份里有字段不完整的内容。" }, { status: 400 });
    await saveDocument(parsed.key, clean, parsed.locale);
  }
  revalidatePath("/", "layout");
  return Response.json({ ok: true });
}
