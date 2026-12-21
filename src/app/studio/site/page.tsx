import { SiteEditor } from "@/components/studio/SiteEditor";
import { StudioLocaleBar } from "@/components/studio/StudioLocaleBar";
import { getDocument } from "@/lib/content";
import { studioLocale } from "@/lib/studio-locale";

export default async function StudioSitePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = await studioLocale(searchParams);
  const site = await getDocument("site", locale);
  return (
    <main>
      <h1>品牌与联系</h1>
      <StudioLocaleBar locale={locale} path="/studio/site" />
      <p className="lead">法定名称用于标题、页脚和关于页。简称只用于页眉。联系方式会同步到页脚和演示页。</p>
      <SiteEditor site={site} locale={locale} />
    </main>
  );
}
