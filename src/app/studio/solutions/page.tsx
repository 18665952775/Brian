import { IntroEditor } from "@/components/studio/IntroEditor";
import { SolutionsEditor } from "@/components/studio/SolutionsEditor";
import { StudioLocaleBar } from "@/components/studio/StudioLocaleBar";
import { getCatalog } from "@/lib/content";
import { studioLocale } from "@/lib/studio-locale";

export default async function StudioSolutionsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = await studioLocale(searchParams);
  const { solutionsIntro, solutions } = await getCatalog(locale);
  return (
    <main>
      <h1>行业方案</h1>
      <StudioLocaleBar locale={locale} path="/studio/solutions" />
      <IntroEditor documentKey="solutionsIntro" intro={solutionsIntro} locale={locale} />
      <h2>方案条目</h2>
      <SolutionsEditor solutions={solutions} locale={locale} />
    </main>
  );
}
