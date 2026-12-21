import type { Metadata } from "next";
import { LocaleLink } from "@/components/LocaleLink";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { casePhoto, photos } from "@/lib/media";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { casesIntro } = await getPublicCatalog();
  return pageMetadata({ title: getUi(await getLocale()).cases, description: casesIntro.lead, path: "/cases" });
}

export default async function CasesPage() {
  const copy = getUi(await getLocale());
  const { casesIntro, cases } = await getPublicCatalog();
  const [featured, ...rest] = cases;
  const casePhotos = Object.fromEntries(
    await Promise.all(cases.map(async (item) => [item.slug, await photoForSlot(`case.${item.slug}`, casePhoto(item.slug))])),
  );
  return (
    <main>
      <PageHero
        kicker={casesIntro.kicker}
        title={casesIntro.headline}
        lead={casesIntro.lead}
        plateLabel={copy.deliveryCheck}
        plate={null}
        image={await photoForSlot("page.cases", featured ? casePhoto(featured.slug) : photos.factory)}
      />
      <section className="band">
        <div className="band-inner">
          {featured ? (
            <article className="feature-case">
              <Photo photo={casePhoto(featured.slug)} className="case-photo" />
              <div className="case-copy">
                <p className="kicker">
                  {featured.code} · {copy.sampleCase}
                </p>
                <h3>{featured.title}</h3>
                <dl>
                  <dt>{copy.challenge}</dt>
                  <dd>{featured.challenge}</dd>
                </dl>
                <dl>
                  <dt>{copy.work}</dt>
                  <dd>{featured.work}</dd>
                </dl>
                <LocaleLink className="text-link" href={`/cases/${featured.slug}`}>
                  {copy.readFull}
                </LocaleLink>
              </div>
            </article>
          ) : null}
          <div className="module-matrix case-matrix">
            {rest.map((item) => (
              <LocaleLink className="module-tile photo-card" href={`/cases/${item.slug}`} key={item.slug}>
                <Photo photo={casePhotos[item.slug] ?? casePhoto(item.slug)} />
                <span className="tile-index">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="tile-go">{copy.readCase}</span>
              </LocaleLink>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
