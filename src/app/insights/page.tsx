import type { Metadata } from "next";
import { LocaleLink } from "@/components/LocaleLink";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { insightPhoto } from "@/lib/media";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { insightsIntro } = await getPublicCatalog();
  return pageMetadata({ title: getUi(await getLocale()).insights, description: insightsIntro.lead, path: "/insights" });
}

export default async function InsightsPage() {
  const copy = getUi(await getLocale());
  const { insightsIntro, insights } = await getPublicCatalog();
  const [featured, ...rest] = insights;
  const insightPhotos = Object.fromEntries(
    await Promise.all(insights.map(async (item) => [item.slug, await photoForSlot(`insight.${item.slug}`, insightPhoto(item.slug))])),
  );
  return (
    <main>
      <PageHero
        kicker={insightsIntro.kicker}
        title={insightsIntro.headline}
        lead={insightsIntro.lead}
        plateLabel={copy.articleIndex}
        plate={null}
        image={await photoForSlot("page.insights")}
      />
      <section className="band">
        <div className="band-inner news-grid">
          {featured ? (
            <LocaleLink className="news-card photo-card" href={`/insights/${featured.slug}`}>
              <Photo photo={insightPhotos[featured.slug]} />
              <span className="code">
                {featured.date} · {featured.category}
              </span>
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <p className="news-excerpt">{featured.body}</p>
              <span className="tile-go">{copy.readFull}</span>
            </LocaleLink>
          ) : null}
          <div className="news-side">
            {rest.map((item) => (
              <LocaleLink href={`/insights/${item.slug}`} key={item.slug}>
                <Photo photo={insightPhotos[item.slug]} className="news-thumb" />
                <span>
                  <time>{item.date}</time>
                  <strong>{item.title}</strong>
                  <span>{item.summary}</span>
                </span>
              </LocaleLink>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
