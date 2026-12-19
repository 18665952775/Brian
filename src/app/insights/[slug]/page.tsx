import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getDocument } from "@/lib/content";
import { insightPhoto } from "@/lib/media";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insights = await getDocument("insights");
  const item = insights.find((entry) => entry.slug === slug);
  return { title: item?.title ?? "资讯" };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const insights = await getDocument("insights");
  const item = insights.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <main>
      <PageHero
        kicker={`${item.category} · 示例稿件`}
        title={item.title}
        meta={item.date}
        lead={item.summary}
        plateLabel="稿件信息"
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
