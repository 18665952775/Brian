import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { photos, solutionPhoto } from "@/lib/media";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getUi(await getLocale()).solutions };
}

export default async function SolutionsPage() {
  const copy = getUi(await getLocale());
  const { solutionsIntro, solutions } = await getPublicCatalog();
  return (
    <main>
      <PageHero
        kicker={solutionsIntro.kicker}
        title={solutionsIntro.headline}
        lead={solutionsIntro.lead}
        plateLabel={copy.industryEntry}
        plate={null}
        image={photos.machining}
      />
      <section className="band">
        <div className="band-inner solution-deck">
          {solutions.map((item) => (
            <Link className="solution-panel photo-panel" href={`/solutions/${item.slug}`} key={item.slug}>
              <Photo photo={solutionPhoto(item.slug)} className="solution-photo" />
              <span className="code">{item.code}</span>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
              <span className="tile-go">{copy.viewSolution}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
