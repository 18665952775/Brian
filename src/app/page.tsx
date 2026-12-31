import type { Metadata } from "next";
import { HeroCarousel } from "@/components/HeroCarousel";
import { LocaleLink } from "@/components/LocaleLink";
import { ModuleSwitch } from "@/components/ModuleSwitch";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { casePhoto, solutionPhoto } from "@/lib/media";
import { photoForSlot, productImage } from "@/lib/media-store";
import { productTree, splitSystemName } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const catalog = await getPublicCatalog();
  return pageMetadata({
    title: catalog.site.legalName,
    description: catalog.home.lead || catalog.site.tagline,
    path: "/",
  });
}

export default async function HomePage() {
  const locale = await getLocale();
  const copy = getUi(locale);
  const { home, products, solutions, cases } = await getPublicCatalog();
  const slides = await Promise.all([0, 1, 2, 3].map((index) => photoForSlot(`hero.${index}`)));
  const solutionPhotos = Object.fromEntries(
    await Promise.all(solutions.map(async (item) => [item.slug, await photoForSlot(`solution.${item.slug}`, solutionPhoto(item.slug))])),
  );
  const casePhotos = Object.fromEntries(
    await Promise.all(cases.map(async (item) => [item.slug, await photoForSlot(`case.${item.slug}`, casePhoto(item.slug))])),
  );
  const moduleItems = await Promise.all(
    productTree(products).map(async ({ system, modules }) => ({
      slug: system.slug,
      name: system.name,
      ...splitSystemName(system.name),
      summary: system.summary,
      links:
        modules.length > 0
          ? modules.map((item) => ({ label: item.name, href: `/products/${item.slug}` }))
          : system.capabilities.map((label) => ({ label, href: `/products/${system.slug}` })),
      photo: await productImage(products, system.slug, "home"),
    })),
  );

  return (
    <main>
      <section className="home-hero">
        <h1 className="sr-only">{home.headline}</h1>
        <HeroCarousel
          slides={slides}
          sampleLabel={copy.sampleImage}
          prevLabel={copy.heroPrev}
          nextLabel={copy.heroNext}
          dotLabel={copy.heroSlide}
        />
      </section>

      <ModuleSwitch
        title={copy.products}
        tabLabel={copy.heroEntries}
        entryLabel={copy.enterSystem}
        sampleLabel={copy.sampleImage}
        locale={locale}
        items={moduleItems}
      />

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>{copy.solutions}</h2>
            <p className="section-note">{copy.solutionsNote}</p>
          </div>
          <div className={solutions.length % 3 === 0 && solutions.length % 4 !== 0 ? "scene-card-row is-three" : "scene-card-row"}>
            {solutions.map((item) => (
              <LocaleLink className="scene-card" href={`/solutions/${item.slug}`} key={item.slug}>
                <Photo photo={solutionPhotos[item.slug]} />
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </LocaleLink>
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
                <Photo photo={casePhotos[item.slug]} />
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <LocaleLink className="text-link" href={`/cases/${item.slug}`}>
                  {copy.readCase}
                </LocaleLink>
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
