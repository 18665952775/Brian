import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getDocument } from "@/lib/content";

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
        plate={
          <div className="plate-facts">
            <p>
              <span>日期</span>
              {item.date}
            </p>
            <p>
              <span>栏目</span>
              {item.category}
            </p>
            <p>
              <span>状态</span>
              示例稿件，供排版使用
            </p>
          </div>
        }
      />
      <div className="shell">
        <div className="panel prose">
          <p>{item.body}</p>
        </div>
      </div>
    </main>
  );
}
