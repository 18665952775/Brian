import type { Metadata } from "next";
import { LocaleLink } from "@/components/LocaleLink";
import { notFound, redirect } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { productImage } from "@/lib/media-store";
import { localeHref } from "@/lib/paths";
import { findProduct } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const copy = getUi(await getLocale());
  const { products } = await getPublicCatalog();
  const found = findProduct(products, slug);
  const item = found?.kind === "merged" ? found.node.system : found?.item;
  return pageMetadata({ title: item?.name ?? copy.products, description: item?.summary ?? copy.products, path: `/products/${item?.slug ?? slug}` });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const copy = getUi(locale);
  const { products } = await getPublicCatalog();
  const found = findProduct(products, slug);
  if (!found) notFound();
  const { item, node, kind } = found;
  if (kind === "merged") redirect(localeHref(locale, `/products/${node.system.slug}`));

  const isSystem = kind === "system";
  const intro = isSystem ? copy.systemIntro : copy.moduleIntro;
  const modules = isSystem ? node.modules : [];
  const siblings = isSystem ? [] : node.modules.filter((entry) => entry.slug !== item.slug);
  const modulePhotos = await Promise.all(modules.map((entry) => productImage(products, entry.slug, "product")));

  return (
    <main>
      <PageHero
        kicker={
          isSystem ? (
            `${item.code} · ${copy.moduleKicker}`
          ) : (
            <>
              <LocaleLink className="kicker-link" href={`/products/${node.system.slug}`}>
                {node.system.name}
              </LocaleLink>
              {` / ${item.code}`}
            </>
          )
        }
        title={item.name}
        lead={item.summary}
        plateLabel={copy.moduleCaps}
        plate={null}
        image={await productImage(products, item.slug, "product")}
        nav={
          <nav className="subnav" aria-label={copy.pageContents}>
            <a href="#intro">{intro}</a>
            {modules.length > 0 ? <a href="#modules">{copy.systemModules}</a> : null}
            <a href="#capability">{copy.capability}</a>
            <a href="#result">{copy.shopResult}</a>
            <LocaleLink href="/contact">{copy.bookDemo}</LocaleLink>
          </nav>
        }
      />
      <div className="shell detail">
        <div className="panel prose" id="intro">
          <h2>{intro}</h2>
          <p>{item.body}</p>
          <LocaleLink className="text-link" href="/contact">
            {isSystem ? copy.bookThisSystem : copy.bookThisModule}
          </LocaleLink>
        </div>
        <aside className="side-stack">
          <div className="side-card" id="capability">
            <h2>{copy.capability}</h2>
            <ul>
              {item.capabilities.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="side-card" id="result">
            <h2>{copy.shopResult}</h2>
            <ul>
              {item.outcomes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </aside>
        {siblings.length > 0 ? (
          <nav className="sibling-modules" aria-label={copy.otherModules}>
            <h2>{copy.otherModules}</h2>
            <ul className="search-browse-links">
              {siblings.map((entry) => (
                <li key={entry.slug}>
                  <LocaleLink href={`/products/${entry.slug}`}>{entry.name}</LocaleLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
      {modules.length > 0 ? (
        <section className="band alt system-modules" id="modules">
          <div className="band-inner">
            <div className="section-head">
              <h2>{copy.systemModules}</h2>
              <p className="section-note">{copy.systemModulesNote}</p>
            </div>
            <div className="system-module-grid">
              {modules.map((entry, index) => (
                <LocaleLink className="module-tile photo-card" href={`/products/${entry.slug}`} key={entry.slug}>
                  <Photo photo={modulePhotos[index]} />
                  <span className="tile-index">{entry.code}</span>
                  <h3>{entry.name}</h3>
                  <p>{entry.summary}</p>
                  <span className="tile-go">{copy.enterModule}</span>
                </LocaleLink>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
