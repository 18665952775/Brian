import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDocument } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const products = await getDocument("products");
  const item = products.find((product) => product.slug === slug);
  return { title: item?.name ?? "产品模块" };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const products = await getDocument("products");
  const item = products.find((product) => product.slug === slug);
  if (!item) notFound();

  return (
    <main className="shell">
      <p className="kicker">
        {item.code} · 产品模块
      </p>
      <h1>{item.name}</h1>
      <p className="lead">{item.summary}</p>
      <div className="detail section">
        <div className="prose">
          <p>{item.body}</p>
          <p>
            <Link href="/contact">预约演示这一模块</Link>
          </p>
        </div>
        <aside>
          <div className="side-list">
            <h2>能力</h2>
            <ul>
              {item.capabilities.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="side-list">
            <h2>现场结果</h2>
            <ul>
              {item.outcomes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
