import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getCatalog } from "@/lib/content";
import { casePhoto, photos } from "@/lib/media";

export const metadata: Metadata = { title: "客户案例" };

export default async function CasesPage() {
  const { casesIntro, cases } = await getCatalog();
  const [featured, ...rest] = cases;
  return (
    <main>
      <PageHero
        kicker={casesIntro.kicker}
        title={casesIntro.headline}
        lead={casesIntro.lead}
        plateLabel="交付核对 · 示例"
        plate={null}
        image={featured ? casePhoto(featured.slug) : photos.factory}
      />
      <section className="band">
        <div className="band-inner">
          {featured ? (
            <article className="feature-case">
              <Photo photo={casePhoto(featured.slug)} className="case-photo" />
              <div className="case-copy">
                <p className="kicker">{featured.code} · 示例案例</p>
                <h3>{featured.title}</h3>
                <dl>
                  <dt>现场问题</dt>
                  <dd>{featured.challenge}</dd>
                </dl>
                <dl>
                  <dt>交付动作</dt>
                  <dd>{featured.work}</dd>
                </dl>
                <Link className="text-link" href={`/cases/${featured.slug}`}>
                  阅读全文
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
                <span className="tile-go">阅读案例</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
