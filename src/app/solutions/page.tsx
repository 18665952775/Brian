import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "行业方案" };

export default async function SolutionsPage() {
  const { solutionsIntro, solutions } = await getCatalog();
  return (
    <main>
      <PageHero
        kicker={solutionsIntro.kicker}
        title={solutionsIntro.headline}
        lead={solutionsIntro.lead}
        plateLabel="行业入口 · 示意"
        plate={
          <ol className="plate-list">
            {solutions.map((item) => (
              <li key={item.slug}>
                <Link href={`/solutions/${item.slug}`}>
                  <span>{item.code}</span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ol>
        }
      />
      <div className="shell">
        <div className="solution-deck">
          {solutions.map((item) => (
            <Link className="solution-panel" href={`/solutions/${item.slug}`} key={item.slug}>
              <span className="code">{item.code}</span>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
              <span className="tile-go">查看方案</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
