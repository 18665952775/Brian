import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "资讯" };

export default async function InsightsPage() {
  const { insightsIntro, insights } = await getCatalog();
  const [featured, ...rest] = insights;
  return (
    <main>
      <PageHero
        kicker={insightsIntro.kicker}
        title={insightsIntro.headline}
        lead={insightsIntro.lead}
        plateLabel="稿件目录 · 示例"
        plate={
          <ol className="plate-list">
            {insights.map((item) => (
              <li key={item.slug}>
                <Link href={`/insights/${item.slug}`}>
                  <span>{item.date}</span>
                  {item.title}
                </Link>
              </li>
            ))}
          </ol>
        }
      />
      <div className="shell news-grid">
        {featured ? (
          <Link className="news-card" href={`/insights/${featured.slug}`}>
            <span className="code">{featured.date} · {featured.category}</span>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <p className="news-excerpt">{featured.body}</p>
            <span className="tile-go">阅读全文</span>
          </Link>
        ) : null}
        <div className="news-side">
          {rest.map((item) => (
            <Link href={`/insights/${item.slug}`} key={item.slug}>
              <time>{item.date}</time>
              <strong>{item.title}</strong>
              <span>{item.summary}</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
