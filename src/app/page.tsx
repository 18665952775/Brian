import Link from "next/link";
import { getCatalog } from "@/lib/content";

export default async function HomePage() {
  const catalog = await getCatalog();
  const { home, products, site } = catalog;

  return (
    <main className="shell">
      <section className="hero">
        <div>
          <p className="kicker">{home.kicker}</p>
          <h1>{home.headline}</h1>
          <p className="lead">{home.lead}</p>
          <div className="hero-actions">
            <Link className="btn" href="/contact">
              {home.primaryCta}
            </Link>
            <Link className="btn secondary" href="/products">
              {home.secondaryCta}
            </Link>
          </div>
        </div>
        <aside className="strip" aria-label={home.stripLabel}>
          <header>
            <span>{site.shortName}</span>
            <span>{home.stripLabel}</span>
          </header>
          <ol>
            {home.stripRows.map((row) => (
              <li key={row.code}>
                <span>{row.code}</span>
                <span>{row.station}</span>
                <span className="state">{row.state}</span>
              </li>
            ))}
          </ol>
        </aside>
      </section>

      <section className="section">
        <div className="metrics">
          {home.metrics.map((item) => (
            <div className="metric" key={item.value}>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>执行原则</h2>
        </div>
        <div className="principles">
          {home.principles.map((item) => (
            <article className="principle" key={item.code}>
              <span>{item.code}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>产品模块</h2>
          <Link href="/products">全部模块</Link>
        </div>
        <div className="index">
          {products.map((item) => (
            <Link href={`/products/${item.slug}`} key={item.slug}>
              <span className="code">{item.code}</span>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="closing">
        <div>
          <h2>{home.closingTitle}</h2>
          <p>{home.closingBody}</p>
        </div>
        <Link className="btn" href="/contact">
          {home.primaryCta}
        </Link>
      </section>
    </main>
  );
}
