import { IntroEditor } from "@/components/studio/IntroEditor";
import { CasesEditor } from "@/components/studio/CasesEditor";
import { getCatalog } from "@/lib/content";

export default async function StudioCasesPage() {
  const { casesIntro, cases } = await getCatalog();
  return (
    <main>
      <h1>客户案例</h1>
      <IntroEditor documentKey="casesIntro" intro={casesIntro} />
      <h2>案例条目</h2>
      <CasesEditor cases={cases} />
    </main>
  );
}
