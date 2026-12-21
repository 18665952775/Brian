import { HomeEditor } from "@/components/studio/HomeEditor";
import { StudioLocaleBar } from "@/components/studio/StudioLocaleBar";
import { getDocument } from "@/lib/content";
import { studioLocale } from "@/lib/studio-locale";

export default async function StudioHomeEditPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = await studioLocale(searchParams);
  const home = await getDocument("home", locale);
  return (
    <main>
      <h1>首页文案</h1>
      <StudioLocaleBar locale={locale} path="/studio/home" />
      <HomeEditor home={home} locale={locale} />
    </main>
  );
}
