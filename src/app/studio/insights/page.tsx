import { IntroEditor } from "@/components/studio/IntroEditor";
import { InsightsEditor } from "@/components/studio/InsightsEditor";
import { getCatalog } from "@/lib/content";

export default async function StudioInsightsPage() {
  const { insightsIntro, insights } = await getCatalog();
  return (
    <main>
      <h1>资讯</h1>
      <IntroEditor documentKey="insightsIntro" intro={insightsIntro} />
      <h2>文章</h2>
      <InsightsEditor insights={insights} />
    </main>
  );
}
