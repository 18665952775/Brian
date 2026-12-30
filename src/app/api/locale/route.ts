import { LOCALE_COOKIE } from "@/lib/locale";
import { isLocale } from "@/lib/locales";

export async function POST(request: Request) {
  let locale = "zh";
  try {
    const body = (await request.json()) as { locale?: string };
    if (!isLocale(body.locale)) {
      return Response.json({ error: "invalid" }, { status: 400 });
    }
    locale = body.locale;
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
