import { IntroEditor } from "@/components/studio/IntroEditor";
import { SolutionsEditor } from "@/components/studio/SolutionsEditor";
import { getCatalog } from "@/lib/content";

export default async function StudioSolutionsPage() {
  const { solutionsIntro, solutions } = await getCatalog();
  return (
    <main>
      <h1>行业方案</h1>
      <IntroEditor documentKey="solutionsIntro" intro={solutionsIntro} />
      <h2>方案条目</h2>
      <SolutionsEditor solutions={solutions} />
    </main>
  );
}
