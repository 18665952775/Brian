import { createChallenge, clientBucket, takeRateLimit } from "@/lib/ops";

export async function GET(request: Request) {
  const allowed = await takeRateLimit(clientBucket(request, "challenge"), 30, 10 * 60 * 1000);
  if (!allowed) return Response.json({ error: "请求过于频繁。" }, { status: 429 });
  const challenge = await createChallenge();
  return Response.json(challenge, { headers: { "cache-control": "no-store" } });
}
