import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "产品模块" };

export default async function ProductsPage() {
  const { productsIntro, products } = await getCatalog();
  return (
    <main>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">{productsIntro.kicker}</p>
          <h1>{productsIntro.headline}</h1>
          <p className="lead">{productsIntro.lead}</p>
          <nav className="subnav" aria-label="模块目录">
            {products.map((item) => (
              <Link href={`/products/${item.slug}`} key={item.slug}>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <div className="shell stack">
        {products.map((item) => (
          <Link className="row-card" href={`/products/${item.slug}`} key={item.slug}>
            <span className="code">{item.code}</span>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
