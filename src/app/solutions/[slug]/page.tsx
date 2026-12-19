import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDocument } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solutions = await getDocument("solutions");
  const item = solutions.find((solution) => solution.slug === slug);
  return { title: item?.name ?? "行业方案" };
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const solutions = await getDocument("solutions");
  const item = solutions.find((solution) => solution.slug === slug);
  if (!item) notFound();

  return (
    <main>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">{item.code} · 行业方案 · 示例</p>
          <h1>{item.name}</h1>
          <p className="lead">{item.summary}</p>
        </div>
      </section>
      <div className="shell detail">
        <div className="panel prose">
          <h2>方案说明</h2>
          <p>{item.body}</p>
        </div>
        <aside className="side-stack">
          <div className="side-card">
            <h2>常见现场问题</h2>
            <ul>
              {item.pains.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="side-card">
            <h2>实施时先对齐</h2>
            <ul>
              {item.approach.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
