import type { Metadata } from "next";
import Link from "next/link";
import { LineSchematic } from "@/components/LineSchematic";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "产品模块" };

export default async function ProductsPage() {
  const { productsIntro, products } = await getCatalog();

  return (
    <main>
      <section className="hero-stage">
        <div className="shell hero">
          <div className="hero-copy">
            <p className="kicker">{productsIntro.kicker}</p>
            <h1>{productsIntro.headline}</h1>
            <p className="lead">{productsIntro.lead}</p>
          </div>
          <LineSchematic />
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>产品模块</h2>
          </div>
          <div className="scene-tabs">
            {products.map((item, index) => (
              <Link className={index === 0 ? "is-active" : undefined} href={`/products/${item.slug}`} key={item.slug}>
                {item.name}
              </Link>
            ))}
          </div>
          <div className="scene-list">
            {products.map((item) => (
              <article className="scene-feature" key={item.slug}>
                <div>
                  <p className="kicker">{item.code}</p>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <Link className="btn ghost" href={`/products/${item.slug}`}>
                    进入模块
                  </Link>
                </div>
                <ul>
                  {item.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
