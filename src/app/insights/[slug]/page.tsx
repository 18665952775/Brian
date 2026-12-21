import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { insightPhoto } from "@/lib/media";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const copy = getUi(await getLocale());
  const { insights } = await getPublicCatalog();
  const item = insights.find((entry) => entry.slug === slug);
  return pageMetadata({ title: item?.title ?? copy.insights, description: item?.summary ?? copy.insights, path: `/insights/${slug}` });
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
        image={await photoForSlot(`insight.${item.slug}`, insightPhoto(item.slug))}
      />
      <div className="shell">
        <div className="panel prose">
          <p>{item.body}</p>
        </div>
      </div>
    </main>
  );
}
