import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { insightPhoto } from "@/lib/media";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const copy = getUi(await getLocale());
  const { insights } = await getPublicCatalog();
  const item = insights.find((entry) => entry.slug === slug);
  return { title: item?.title ?? copy.insights };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const copy = getUi(await getLocale());
  const { insights } = await getPublicCatalog();
  const item = insights.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <main>
      <PageHero
        kicker={`${item.category} · ${copy.sampleArticle}`}
        title={item.title}
        meta={item.date}
        lead={item.summary}
        plateLabel={copy.articleInfo}
        plate={null}
        image={insightPhoto(item.slug)}
      />
      <div className="shell">
        <div className="panel prose">
          <p>{item.body}</p>
        </div>
      </div>
    </main>
  );
}
