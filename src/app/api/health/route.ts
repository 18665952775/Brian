import { sql } from "@/lib/db";

export async function GET() {
  const started = Date.now();
  try {
    await sql("select 1 as ok");
    return Response.json({ ok: true, databaseMs: Date.now() - started });
  } catch {
    return Response.json({ ok: false, databaseMs: Date.now() - started }, { status: 503 });
  }
}
