import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "行业方案" };

export default async function SolutionsPage() {
  const { solutionsIntro, solutions } = await getCatalog();
  return (
    <main className="shell">
      <header className="page-intro">
        <p className="kicker">{solutionsIntro.kicker}</p>
        <h1>{solutionsIntro.headline}</h1>
        <p className="lead">{solutionsIntro.lead}</p>
      </header>
      <div className="index">
        {solutions.map((item) => (
          <Link href={`/solutions/${item.slug}`} key={item.slug}>
            <span className="code">{item.code}</span>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
