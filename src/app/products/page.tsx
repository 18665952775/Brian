import type { Metadata } from "next";
import { LocaleLink } from "@/components/LocaleLink";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { photoForSlot, productImage } from "@/lib/media-store";
import { productTree } from "@/lib/products";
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
  const tree = productTree(products);
  const productPhotos = Object.fromEntries(
    await Promise.all(tree.map(async ({ system }) => [system.slug, await productImage(products, system.slug, "product")])),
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
            {tree.map(({ system: item }) => (
              <a href={`#scene-${item.slug}`} key={item.slug}>
                {item.name}
              </a>
            ))}
          </div>
          <div className="scene-stack">
            {tree.map(({ system: item, modules }, index) => (
              <article className={index % 2 === 1 ? "scene-block is-reverse" : "scene-block"} id={`scene-${item.slug}`} key={item.slug}>
                <div className="scene-copy">
                  <p className="kicker">{item.code}</p>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  {modules.length > 0 ? (
                    <ul className="scene-modules" aria-label={copy.systemModules}>
                      {modules.map((child) => (
                        <li key={child.slug}>
                          <LocaleLink href={`/products/${child.slug}`}>{child.name}</LocaleLink>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul>
                      {item.capabilities.map((capability) => (
                        <li key={capability}>{capability}</li>
                      ))}
                    </ul>
                  )}
                  <LocaleLink className="btn ghost" href={`/products/${item.slug}`}>
                    {copy.enterSystem}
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
