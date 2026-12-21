import type { Metadata } from "next";
import { LocaleLink } from "@/components/LocaleLink";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { productPhoto } from "@/lib/media";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const copy = getUi(await getLocale());
  const { products } = await getPublicCatalog();
  const item = products.find((product) => product.slug === slug);
  return pageMetadata({ title: item?.name ?? copy.products, description: item?.summary ?? copy.products, path: `/products/${slug}` });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const copy = getUi(await getLocale());
  const { products } = await getPublicCatalog();
  const item = products.find((product) => product.slug === slug);
  if (!item) notFound();

  return (
    <main>
      <PageHero
        kicker={`${item.code} · ${copy.moduleKicker}`}
        title={item.name}
        lead={item.summary}
        plateLabel={copy.moduleCaps}
        plate={null}
        image={await photoForSlot(`product.${item.slug}`, productPhoto(item.slug))}
        nav={
          <nav className="subnav" aria-label={copy.pageContents}>
            <a href="#intro">{copy.moduleIntro}</a>
            <a href="#capability">{copy.capability}</a>
            <a href="#result">{copy.shopResult}</a>
            <LocaleLink href="/contact">{copy.bookDemo}</LocaleLink>
          </nav>
        }
      />
      <div className="shell detail">
        <div className="panel prose" id="intro">
          <h2>{copy.moduleIntro}</h2>
          <p>{item.body}</p>
          <LocaleLink className="text-link" href="/contact">
            {copy.bookThisModule}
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
      </div>
    </main>
  );
}
