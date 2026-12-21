import { sql } from "@/lib/db";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response("Not found", { status: 404 });
  const rows = await sql<{ mime: string; bytes: Buffer | Uint8Array }>(
    "select mime, bytes from media_files where id = $1",
    [id],
  );
  const row = rows[0];
  if (!row) return new Response("Not found", { status: 404 });
  const body = Buffer.from(row.bytes);
  return new Response(body, {
    headers: {
      "content-type": row.mime,
      "cache-control": "public, max-age=86400",
      "x-content-type-options": "nosniff",
    },
  });
}
