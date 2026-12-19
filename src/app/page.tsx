import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { casePhoto, photos, solutionPhoto } from "@/lib/media";

export default async function HomePage() {
  const locale = await getLocale();
  const copy = getUi(locale);
  const { home, products, solutions, cases } = await getPublicCatalog();

  return (
    <main>
      <section className="home-hero">
        <HeroCarousel
          slides={[photos.factory, photos.line, photos.machining, photos.desk]}
          sampleLabel={copy.sampleImage}
          prevLabel={copy.heroPrev}
          nextLabel={copy.heroNext}
          dotLabel={copy.heroSlide}
        />
        <div className="home-hero-copy">
          <p className="kicker">{home.kicker}</p>
          <h1>{home.headline}</h1>
          <p className="lead">{home.lead}</p>
          <div className="hero-actions">
            <Link className="btn" href="/contact" prefetch>
              {home.primaryCta}
            </Link>
            <Link className="btn secondary" href="/products" prefetch>
              {home.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="band home-modules">
        <div className="band-inner">
          <div className="section-head">
            <h2>{copy.products}</h2>
            <p className="section-note">{copy.productsNote}</p>
          </div>
          <nav className="hero-entries" aria-label={copy.heroEntries}>
            {products.map((item) => (
              <Link href={`/products/${item.slug}`} key={item.slug}>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="module-panel">
        <Photo photo={photos.kitting} className="module-panel-photo" />
        <div className="module-panel-copy">
          <h2>{copy.modulePanelTitle}</h2>
          <nav className="module-panel-links" aria-label={copy.heroEntries}>
            {products.map((item) => (
              <Link href={`/products/${item.slug}`} key={item.slug}>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>{copy.solutions}</h2>
            <p className="section-note">{copy.solutionsNote}</p>
          </div>
          <div className="scene-card-row">
            {solutions.map((item) => (
              <Link className="scene-card" href={`/solutions/${item.slug}`} key={item.slug}>
                <Photo photo={solutionPhoto(item.slug)} />
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="band-inner">
          <div className="section-head">
            <h2>{copy.cases}</h2>
            <p className="section-note">{copy.casesNote}</p>
          </div>
          <div className="case-card-row">
            {cases.map((item) => (
              <article className="case-card" key={item.slug}>
                <Photo photo={casePhoto(item.slug)} />
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <Link className="text-link" href={`/cases/${item.slug}`}>
                  {copy.readCase}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>{copy.capabilityTitle}</h2>
            <p className="section-note">{copy.capabilityNote}</p>
          </div>
          <div className="capability-band">
            {(locale === "en"
              ? [
                  ["Orders", home.metrics[0]?.label],
                  ["Lots", home.metrics[1]?.label],
                  ["Steps", home.principles[0]?.title],
                  ["Boards", home.principles[2]?.title],
                ]
              : [
                  ["工单", home.metrics[0]?.label],
                  ["批次", home.metrics[1]?.label],
                  ["工序", home.principles[0]?.title],
                  ["看板", home.principles[2]?.title],
                ]
            ).map(([label, detail]) => (
              <article key={label}>
                <strong>{label}</strong>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
