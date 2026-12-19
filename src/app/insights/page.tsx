import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { insightPhoto, photos } from "@/lib/media";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getUi(await getLocale()).insights };
}

export default async function InsightsPage() {
  const copy = getUi(await getLocale());
  const { insightsIntro, insights } = await getPublicCatalog();
  const [featured, ...rest] = insights;
  return (
    <main>
      <PageHero
        kicker={insightsIntro.kicker}
        title={insightsIntro.headline}
        lead={insightsIntro.lead}
        plateLabel={copy.articleIndex}
        plate={null}
        image={photos.desk}
      />
      <section className="band">
        <div className="band-inner news-grid">
          {featured ? (
            <Link className="news-card photo-card" href={`/insights/${featured.slug}`}>
              <Photo photo={insightPhoto(featured.slug)} />
              <span className="code">
                {featured.date} · {featured.category}
              </span>
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <p className="news-excerpt">{featured.body}</p>
              <span className="tile-go">{copy.readFull}</span>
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
