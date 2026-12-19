import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "产品模块" };

export default async function ProductsPage() {
  const { productsIntro, products } = await getCatalog();
  return (
    <main className="shell">
      <header className="page-intro">
        <p className="kicker">{productsIntro.kicker}</p>
        <h1>{productsIntro.headline}</h1>
        <p className="lead">{productsIntro.lead}</p>
      </header>
      <div className="index">
        {products.map((item) => (
          <Link href={`/products/${item.slug}`} key={item.slug}>
            <span className="code">{item.code}</span>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
