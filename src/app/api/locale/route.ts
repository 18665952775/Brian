import { LOCALE_COOKIE, type Locale } from "@/lib/locale";

export async function POST(request: Request) {
  let locale: Locale = "zh";
  try {
    const body = (await request.json()) as { locale?: string };
    locale = body.locale === "en" ? "en" : "zh";
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const response = Response.json({ ok: true, locale });
  response.headers.append(
    "set-cookie",
    `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`,
  );
  return response;
}
