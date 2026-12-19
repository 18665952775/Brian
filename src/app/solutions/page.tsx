import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "行业方案" };

export default async function SolutionsPage() {
  const { solutionsIntro, solutions } = await getCatalog();
  return (
    <main>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">{solutionsIntro.kicker}</p>
          <h1>{solutionsIntro.headline}</h1>
          <p className="lead">{solutionsIntro.lead}</p>
        </div>
      </section>
      <div className="shell">
        <div className="industry-grid">
          {solutions.map((item) => (
            <Link className="industry-card" href={`/solutions/${item.slug}`} key={item.slug}>
              <span className="code">{item.code}</span>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
