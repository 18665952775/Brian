import type { Metadata } from "next";
import { LocaleLink } from "@/components/LocaleLink";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { solutionPhoto } from "@/lib/media";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { solutionsIntro } = await getPublicCatalog();
  return pageMetadata({ title: getUi(await getLocale()).solutions, description: solutionsIntro.lead, path: "/solutions" });
}

export default async function SolutionsPage() {
  const copy = getUi(await getLocale());
  const { solutionsIntro, solutions } = await getPublicCatalog();
  const solutionPhotos = Object.fromEntries(
    await Promise.all(solutions.map(async (item) => [item.slug, await photoForSlot(`solution.${item.slug}`, solutionPhoto(item.slug))])),
  );
  return (
    <main>
      <PageHero
        kicker={solutionsIntro.kicker}
        title={solutionsIntro.headline}
        lead={solutionsIntro.lead}
        plateLabel={copy.industryEntry}
        plate={null}
        image={await photoForSlot("page.solutions")}
      />
      <section className="band">
        <div className="band-inner solution-deck">
          {solutions.map((item) => (
            <LocaleLink className="solution-panel photo-panel" href={`/solutions/${item.slug}`} key={item.slug}>
              <Photo photo={solutionPhotos[item.slug]} className="solution-photo" />
              <span className="code">{item.code}</span>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
              <span className="tile-go">{copy.viewSolution}</span>
            </LocaleLink>
          ))}
        </div>
      </section>
    </main>
  );
}
