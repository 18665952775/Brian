import type { Metadata } from "next";
import { LocaleLink } from "@/components/LocaleLink";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { productPhoto } from "@/lib/media";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { productsIntro } = await getPublicCatalog();
  return pageMetadata({
    title: getUi(await getLocale()).products,
    description: productsIntro.lead,
    path: "/products",
  });
}

export default async function ProductsPage() {
  const copy = getUi(await getLocale());
  const { productsIntro, products } = await getPublicCatalog();
  const productPhotos = Object.fromEntries(
    await Promise.all(products.map(async (item) => [item.slug, await photoForSlot(`product.${item.slug}`, productPhoto(item.slug))])),
  );

  return (
    <main>
      <section className="hero-stage">
        <div className="shell hero">
          <div className="hero-copy">
            <p className="kicker">{productsIntro.kicker}</p>
            <h1>{productsIntro.headline}</h1>
            <p className="lead">{productsIntro.lead}</p>
          </div>
          <Photo photo={await photoForSlot("page.products")} priority className="hero-photo" />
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
                  <LocaleLink className="btn ghost" href={`/products/${item.slug}`}>
                    {copy.enterModule}
                  </LocaleLink>
                </div>
                <Photo photo={productPhotos[item.slug]} />
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
