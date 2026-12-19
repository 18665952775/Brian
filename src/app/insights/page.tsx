import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getCatalog } from "@/lib/content";
import { insightPhoto, photos } from "@/lib/media";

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
        plate={null}
        image={photos.desk}
      />
      <section className="band">
        <div className="band-inner news-grid">
          {featured ? (
            <Link className="news-card photo-card" href={`/insights/${featured.slug}`}>
              <Photo photo={insightPhoto(featured.slug)} />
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
                <Photo photo={insightPhoto(item.slug)} className="news-thumb" />
                <span>
                  <time>{item.date}</time>
                  <strong>{item.title}</strong>
                  <span>{item.summary}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
