import { createHash, randomBytes } from "node:crypto";
import { sql } from "@/lib/db";

export async function recordFormEvent(kind: string, ok: boolean, detail: string): Promise<void> {
  await sql("insert into form_events (kind, ok, detail) values ($1, $2, $3)", [kind, ok, detail.slice(0, 240)]);
}

export async function listFormEvents(limit = 40) {
  return sql<{ id: string; kind: string; ok: boolean; detail: string; created_at: string }>(
    `select id, kind, ok, detail, created_at::text as created_at
     from form_events
     order by created_at desc
     limit $1`,
    [limit],
  );
}

export function clientBucket(request: Request, kind: string): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const ip = forwarded || request.headers.get("x-real-ip") || "local";
  return createHash("sha256").update(`${kind}:${ip}`).digest("hex");
}

export async function takeRateLimit(bucket: string, limit: number, windowMs: number): Promise<boolean> {
  const rows = await sql<{ hits: number; window_started_at: string }>(
    "select hits, window_started_at from form_limits where bucket = $1",
    [bucket],
  );
  const now = Date.now();
  const current = rows[0];
  if (!current || now - new Date(current.window_started_at).getTime() > windowMs) {
    await sql(
      `insert into form_limits (bucket, hits, window_started_at)
       values ($1, 1, now())
       on conflict (bucket) do update set hits = 1, window_started_at = now()`,
      [bucket],
    );
    return true;
  }
  if (current.hits >= limit) return false;
  await sql("update form_limits set hits = hits + 1 where bucket = $1", [bucket]);
  return true;
}

export async function createChallenge(): Promise<{ id: string; question: string }> {
  const left = 2 + Math.floor(Math.random() * 8);
  const right = 1 + Math.floor(Math.random() * 8);
  const id = crypto.randomUUID();
  const answerHash = createHash("sha256").update(`${id}:${left + right}`).digest("hex");
  await sql("delete from form_challenges where expires_at < now()");
  await sql(
    "insert into form_challenges (id, answer_hash, expires_at) values ($1, $2, now() + interval '20 minutes')",
    [id, answerHash],
  );
  return { id, question: `${left} + ${right}` };
}

export async function consumeChallenge(id: string, answer: string): Promise<boolean> {
  const rows = await sql<{ answer_hash: string }>(
    "delete from form_challenges where id = $1 and expires_at >= now() returning answer_hash",
    [id],
  );
  if (!rows[0]) return false;
  const expected = createHash("sha256").update(`${id}:${answer.trim()}`).digest("hex");
  return rows[0].answer_hash === expected;
}

export function newDownloadToken(): string {
  return randomBytes(18).toString("hex");
}
