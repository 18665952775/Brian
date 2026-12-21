import { requireIdentity } from "../../../../../cursor/identity";
import { sql } from "@/lib/db";
import { viewerCanEdit } from "@/lib/viewer";

export async function POST(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (!viewerCanEdit(identity)) {
    return Response.json({ error: "当前身份不能修改站点内容。" }, { status: 403 });
  }

  const form = await request.formData();
  const slot = String(form.get("slot") ?? "");
  const file = form.get("file");
  const allowed = /^(hero\.[0-3]|home\.[a-z0-9-]+|page\.[a-z]+|product\.[a-z0-9-]+|solution\.[a-z0-9-]+|case\.[a-z0-9-]+|insight\.[a-z0-9-]+)$/;
  if (!allowed.test(slot) || !(file instanceof File)) {
    return Response.json({ error: "请选择图片位置和文件。" }, { status: 400 });
  }
  if (file.size > 4_000_000) {
    return Response.json({ error: "图片不能超过 4MB。" }, { status: 400 });
  }

  const input = Buffer.from(await file.arrayBuffer());
  const sharp = (await import("sharp")).default;
  let output: Buffer;
  let width = 0;
  let height = 0;
  try {
    const image = sharp(input, { failOn: "error" }).rotate();
    const meta = await image.metadata();
    if (!meta.width || !meta.height) throw new Error("size");
    const resized = image.resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true });
    output = await resized.webp({ quality: 78 }).toBuffer();
    const outMeta = await sharp(output).metadata();
    width = outMeta.width ?? meta.width;
    height = outMeta.height ?? meta.height;
  } catch {
    return Response.json({ error: "只能上传可识别的图片。" }, { status: 400 });
  }

  const rows = await sql<{ id: string }>(
    `insert into media_files (slot, mime, width, height, bytes)
     values ($1, 'image/webp', $2, $3, $4)
     returning id`,
    [slot, width, height, output],
  );
  return Response.json({ ok: true, id: rows[0]?.id });
}
