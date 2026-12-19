import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "资讯" };

export default async function InsightsPage() {
  const { insightsIntro, insights } = await getCatalog();
  return (
    <main className="shell">
      <header className="page-intro">
        <p className="kicker">{insightsIntro.kicker}</p>
        <h1>{insightsIntro.headline}</h1>
        <p className="lead">{insightsIntro.lead}</p>
      </header>
      <div className="index">
        {insights.map((item) => (
          <Link href={`/insights/${item.slug}`} key={item.slug}>
            <span className="code">{item.date}</span>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
