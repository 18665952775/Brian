import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">{item.category} · 示例稿件</p>
          <h1>{item.title}</h1>
          <p className="meta-line">{item.date}</p>
          <p className="lead">{item.summary}</p>
        </div>
      </section>
      <div className="shell">
        <div className="panel prose">
          <p>{item.body}</p>
        </div>
      </div>
    </main>
  );
}
