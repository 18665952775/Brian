import { IntroEditor } from "@/components/studio/IntroEditor";
import { InsightsEditor } from "@/components/studio/InsightsEditor";
import { StudioLocaleBar } from "@/components/studio/StudioLocaleBar";
import { getCatalog } from "@/lib/content";
import { studioLocale } from "@/lib/studio-locale";

export default async function StudioInsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = await studioLocale(searchParams);
  const { insightsIntro, insights } = await getCatalog(locale);
  return (
    <main>
      <h1>资讯</h1>
      <StudioLocaleBar locale={locale} path="/studio/insights" />
      <IntroEditor documentKey="insightsIntro" intro={insightsIntro} locale={locale} />
      <h2>文章</h2>
      <InsightsEditor insights={insights} locale={locale} />
    </main>
  );
}
