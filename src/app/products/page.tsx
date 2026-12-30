import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { photos, productPhoto } from "@/lib/media";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getUi(await getLocale()).products };
}

export default async function ProductsPage() {
  const copy = getUi(await getLocale());
  const { productsIntro, products } = await getPublicCatalog();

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
            <h2>{copy.products}</h2>
            <p className="section-note">{copy.productsNote}</p>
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
                    {copy.enterModule}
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
