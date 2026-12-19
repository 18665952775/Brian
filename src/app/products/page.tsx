import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { getCatalog } from "@/lib/content";
import { photos, productPhoto } from "@/lib/media";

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
          <Photo photo={photos.line} priority className="hero-photo" />
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>产品模块</h2>
            <p className="section-note">按现场分工展开，再回到同一张工单</p>
          </div>
          <div className="scene-tabs">
            {products.map((item) => (
              <a href={`#scene-${item.slug}`} key={item.slug}>
                {item.name}
              </a>
            ))}
          </div>
          <div className="scene-stack">
            {products.map((item, index) => (
              <article className={index % 2 === 1 ? "scene-block is-reverse" : "scene-block"} id={`scene-${item.slug}`} key={item.slug}>
                <div className="scene-copy">
                  <p className="kicker">{item.code}</p>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <ul>
                    {item.capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                  <Link className="btn ghost" href={`/products/${item.slug}`}>
                    进入模块
                  </Link>
                </div>
                <Photo photo={productPhoto(item.slug)} />
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
