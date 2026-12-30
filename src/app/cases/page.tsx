import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { casePhoto, photos } from "@/lib/media";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getUi(await getLocale()).cases };
}

export default async function CasesPage() {
  const copy = getUi(await getLocale());
  const { casesIntro, cases } = await getPublicCatalog();
  const [featured, ...rest] = cases;
  return (
    <main>
      <PageHero
        kicker={casesIntro.kicker}
        title={casesIntro.headline}
        lead={casesIntro.lead}
        plateLabel={copy.deliveryCheck}
        plate={null}
        image={featured ? casePhoto(featured.slug) : photos.factory}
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
                <Link className="text-link" href={`/cases/${featured.slug}`}>
                  {copy.readFull}
                </Link>
              </div>
            </article>
          ) : null}
          <div className="module-matrix case-matrix">
            {rest.map((item) => (
              <Link className="module-tile photo-card" href={`/cases/${item.slug}`} key={item.slug}>
                <Photo photo={casePhoto(item.slug)} />
                <span className="tile-index">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="tile-go">{copy.readCase}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
