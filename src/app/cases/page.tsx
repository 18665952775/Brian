import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "客户案例" };

export default async function CasesPage() {
  const { casesIntro, cases } = await getCatalog();
  const [featured, ...rest] = cases;
  return (
    <main>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">{casesIntro.kicker}</p>
          <h1>{casesIntro.headline}</h1>
          <p className="lead">{casesIntro.lead}</p>
        </div>
      </section>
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
        <div className="stack">
          {rest.map((item) => (
            <Link className="row-card" href={`/cases/${item.slug}`} key={item.slug}>
              <span className="code">{item.code}</span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
