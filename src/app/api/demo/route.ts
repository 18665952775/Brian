import { createDemoRequest } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { notifyLead } from "@/lib/notify";
import { clientBucket, consumeChallenge, newDownloadToken, recordFormEvent, takeRateLimit } from "@/lib/ops";

function clip(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

const kinds = new Set(["demo", "message", "download"]);

export async function POST(request: Request) {
  const copy = getUi(await getLocale());
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    await recordFormEvent("demo", false, "bad-json");
    return Response.json({ error: copy.formBadRequest }, { status: 400 });
  }

  const kind = kinds.has(clip(body.kind, 20)) ? clip(body.kind, 20) : "demo";
  const allowed = await takeRateLimit(clientBucket(request, kind), 5, 10 * 60 * 1000);
  if (!allowed) {
    await recordFormEvent(kind, false, "rate-limit");
    return Response.json({ error: copy.formRateLimit }, { status: 429 });
  }

  if (clip(body.website, 80) !== "") {
    await recordFormEvent(kind, false, "honeypot");
    return Response.json({ ok: true });
  }

  const challengeOk = await consumeChallenge(clip(body.challengeId, 80), clip(body.challengeAnswer, 8));
  if (!challengeOk) {
    await recordFormEvent(kind, false, "challenge");
    return Response.json({ error: copy.formChallenge }, { status: 400 });
  }

  const company = clip(body.company, 120);
  const contactName = clip(body.contactName, 40);
  const phone = clip(body.phone, 40);
  const email = clip(body.email, 120);
  const industry = clip(body.industry, 40);
  const message = clip(body.message, 2000);

  if (!company || !contactName || !phone) {
    await recordFormEvent(kind, false, "required");
    return Response.json({ error: copy.formRequired }, { status: 400 });
  }
  if (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    await recordFormEvent(kind, false, "email");
    return Response.json({ error: copy.formEmailInvalid }, { status: 400 });
  }

  const downloadToken = kind === "download" ? newDownloadToken() : "";
  const notifyStatus = await notifyLead({ kind, company, contactName, phone, email, message });
  await createDemoRequest({
    company,
    contactName,
    phone,
    email,
    industry,
    message,
    kind,
    notifyStatus,
    downloadToken,
  });
  await recordFormEvent(kind, true, notifyStatus);
  return Response.json({ ok: true, downloadToken: downloadToken || undefined });
}
