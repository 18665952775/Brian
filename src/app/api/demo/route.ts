import { createDemoRequest } from "@/lib/content";

function clip(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "请求格式不正确。" }, { status: 400 });
  }

  if (clip(body.website, 80) !== "") {
    return Response.json({ ok: true });
  }

  const company = clip(body.company, 120);
  const contactName = clip(body.contactName, 40);
  const phone = clip(body.phone, 40);
  const email = clip(body.email, 120);
  const industry = clip(body.industry, 40);
  const message = clip(body.message, 2000);

  if (!company || !contactName || !phone) {
    return Response.json({ error: "请填写工厂名称、联系人称呼和电话。" }, { status: 400 });
  }

  await createDemoRequest({ company, contactName, phone, email, industry, message });
  return Response.json({ ok: true });
}
