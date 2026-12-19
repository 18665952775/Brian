import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "资讯" };

export default async function InsightsPage() {
  const { insightsIntro, insights } = await getCatalog();
  const [featured, ...rest] = insights;
  return (
    <main>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">{insightsIntro.kicker}</p>
          <h1>{insightsIntro.headline}</h1>
          <p className="lead">{insightsIntro.lead}</p>
        </div>
      </section>
      <div className="shell news-grid">
        {featured ? (
          <Link className="news-card" href={`/insights/${featured.slug}`}>
            <span className="code">{featured.date}</span>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
          </Link>
        ) : null}
        <div className="news-side">
          {rest.map((item) => (
            <Link href={`/insights/${item.slug}`} key={item.slug}>
              <time>{item.date}</time>
              <strong>{item.title}</strong>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
