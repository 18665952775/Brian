import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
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
    <main>
      <PageHero
        kicker={`${item.code} · 产品模块`}
        title={item.name}
        lead={item.summary}
        plateLabel="本模块能力"
        plate={
          <ol className="plate-list">
            {item.capabilities.map((line, index) => (
              <li key={line}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {line}
              </li>
            ))}
          </ol>
        }
        nav={
          <nav className="subnav" aria-label="本页内容">
            <a href="#intro">模块说明</a>
            <a href="#capability">能力</a>
            <a href="#result">现场结果</a>
            <Link href="/contact">预约演示</Link>
          </nav>
        }
      />
      <div className="shell detail">
        <div className="panel prose" id="intro">
          <h2>模块说明</h2>
          <p>{item.body}</p>
          <Link className="text-link" href="/contact">
            预约演示这一模块
          </Link>
        </div>
        <aside className="side-stack">
          <div className="side-card" id="capability">
            <h2>能力</h2>
            <ul>
              {item.capabilities.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="side-card" id="result">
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
