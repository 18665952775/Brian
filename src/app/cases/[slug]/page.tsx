import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { casePhoto } from "@/lib/media";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const copy = getUi(await getLocale());
  const { cases } = await getPublicCatalog();
  const item = cases.find((entry) => entry.slug === slug);
  return pageMetadata({ title: item?.title ?? copy.cases, description: item?.summary ?? copy.cases, path: `/cases/${slug}` });
}

export default async function CaseDetailPage({ params }: Props) {
  const { slug } = await params;
  const copy = getUi(await getLocale());
  const { cases } = await getPublicCatalog();
  const item = cases.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <main>
      <PageHero
        kicker={`${item.code} · ${copy.sampleCase}`}
        title={item.title}
        meta={`${item.industry} · ${item.location}`}
        lead={item.summary}
        plateLabel={copy.caseInfo}
        plate={null}
        image={await photoForSlot(`case.${item.slug}`, casePhoto(item.slug))}
      />
      <div className="shell detail">
        <div className="panel prose">
          <h2>{copy.caseProblem}</h2>
          <p>{item.challenge}</p>
          <h2>{copy.work}</h2>
          <p>{item.work}</p>
          <h2>{copy.caseResult}</h2>
          <p>{item.result}</p>
        </div>
        <aside className="side-card">
          <h2>{copy.caseAside}</h2>
          <ul>
            <li>{item.industry}</li>
            <li>{item.location}</li>
            <li>{copy.sampleNarrative}</li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
