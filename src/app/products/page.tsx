import type { Metadata } from "next";
import Link from "next/link";
import { LineSchematic } from "@/components/LineSchematic";
import { PageHero } from "@/components/PageHero";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "产品模块" };

export default async function ProductsPage() {
  const { productsIntro, products } = await getCatalog();
  const [lead, ...rest] = products;

  return (
    <main>
      <PageHero
        kicker={productsIntro.kicker}
        title={productsIntro.headline}
        lead={productsIntro.lead}
        plateLabel="执行链路 · 工单示意"
        plate={<LineSchematic />}
      />

      <section className="shell module-deck">
        <div className="module-index" aria-label="模块索引">
          {products.map((item) => (
            <Link href={`/products/${item.slug}`} key={item.slug}>
              <span>{item.code}</span>
              {item.name}
            </Link>
          ))}
        </div>

        {lead ? (
          <Link className="module-lead" href={`/products/${lead.slug}`}>
            <div>
              <span className="code">{lead.code}</span>
              <h2>{lead.name}</h2>
              <p>{lead.summary}</p>
              <span className="tile-go">进入模块</span>
            </div>
            <ul>
              {lead.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Link>
        ) : null}

        <div className="module-matrix">
          {rest.map((item) => (
            <Link className="module-tile" href={`/products/${item.slug}`} key={item.slug}>
              <span className="tile-index">{item.code}</span>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
              <ul className="tile-specs">
                {item.capabilities.slice(0, 3).map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
              <span className="tile-go">进入模块</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
