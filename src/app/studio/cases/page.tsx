import { IntroEditor } from "@/components/studio/IntroEditor";
import { CasesEditor } from "@/components/studio/CasesEditor";
import { StudioLocaleBar } from "@/components/studio/StudioLocaleBar";
import { getCatalog } from "@/lib/content";
import { studioLocale } from "@/lib/studio-locale";

export default async function StudioCasesPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = await studioLocale(searchParams);
  const { casesIntro, cases } = await getCatalog(locale);
  return (
    <main>
      <h1>客户案例</h1>
      <StudioLocaleBar locale={locale} path="/studio/cases" />
      <IntroEditor documentKey="casesIntro" intro={casesIntro} locale={locale} />
      <h2>案例条目</h2>
      <CasesEditor cases={cases} locale={locale} />
    </main>
  );
}
