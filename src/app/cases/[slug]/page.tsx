import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getDocument } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cases = await getDocument("cases");
  const item = cases.find((entry) => entry.slug === slug);
  return { title: item?.title ?? "客户案例" };
}

export default async function CaseDetailPage({ params }: Props) {
  const { slug } = await params;
  const cases = await getDocument("cases");
  const item = cases.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <main>
      <PageHero
        kicker={`${item.code} · 示例案例`}
        title={item.title}
        meta={`${item.industry} · ${item.location}`}
        lead={item.summary}
        plateLabel="案例信息 · 示例"
        plate={
          <div className="plate-facts">
            <p>
              <span>行业</span>
              {item.industry}
            </p>
            <p>
              <span>地点</span>
              {item.location}
            </p>
            <p>
              <span>说明</span>
              示例叙述，非真实客户
            </p>
          </div>
        }
      />
      <div className="shell detail">
        <div className="panel prose">
          <h2>当时的问题</h2>
          <p>{item.challenge}</p>
          <h2>交付动作</h2>
          <p>{item.work}</p>
          <h2>结果说明</h2>
          <p>{item.result}</p>
        </div>
        <aside className="side-card">
          <h2>案例信息</h2>
          <ul>
            <li>{item.industry}</li>
            <li>{item.location}</li>
            <li>示例叙述，非真实客户</li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
