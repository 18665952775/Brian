import { AboutEditor } from "@/components/studio/AboutEditor";
import { StudioLocaleBar } from "@/components/studio/StudioLocaleBar";
import { getDocument } from "@/lib/content";
import { studioLocale } from "@/lib/studio-locale";

export default async function StudioAboutPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = await studioLocale(searchParams);
  const about = await getDocument("about", locale);
  return (
    <main>
      <h1>关于页</h1>
      <StudioLocaleBar locale={locale} path="/studio/about" />
      <AboutEditor about={about} locale={locale} />
    </main>
  );
}
