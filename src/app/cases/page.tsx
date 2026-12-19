import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getCatalog } from "@/lib/content";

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
        plate={
          featured ? (
            <div className="plate-facts">
              <p>
                <span>{featured.code}</span>
                {featured.industry}
              </p>
              <p>
                <span>地点</span>
                {featured.location}
              </p>
              <p>
                <span>问题</span>
                {featured.challenge}
              </p>
            </div>
          ) : null
        }
      />
      <div className="shell">
        {featured ? (
          <article className="feature-case">
            <div className="case-visual">
              <p className="kicker">{featured.code} · 示例案例</p>
              <strong>{featured.title}</strong>
            </div>
            <div className="case-copy">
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
            <Link className="module-tile" href={`/cases/${item.slug}`} key={item.slug}>
              <span className="tile-index">{item.code}</span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <span className="tile-go">阅读案例</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
