import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getCatalog } from "@/lib/content";
import { photos, solutionPhoto } from "@/lib/media";

export const metadata: Metadata = { title: "行业方案" };

export default async function SolutionsPage() {
  const { solutionsIntro, solutions } = await getCatalog();
  return (
    <main>
      <PageHero
        kicker={solutionsIntro.kicker}
        title={solutionsIntro.headline}
        lead={solutionsIntro.lead}
        plateLabel="行业入口 · 示意"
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
              <span className="tile-go">查看方案</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
