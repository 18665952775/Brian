import { SiteEditor } from "@/components/studio/SiteEditor";
import { getDocument } from "@/lib/content";

export default async function StudioSitePage() {
  const site = await getDocument("site");
  return (
    <main>
      <h1>品牌与联系</h1>
      <p className="lead">法定名称用于标题、页脚和关于页。简称只用于页眉。联系方式会同步到页脚和演示页。</p>
      <SiteEditor site={site} />
    </main>
  );
}
