import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "客户案例" };

export default async function CasesPage() {
  const { casesIntro, cases } = await getCatalog();
  return (
    <main className="shell">
      <header className="page-intro">
        <p className="kicker">{casesIntro.kicker}</p>
        <h1>{casesIntro.headline}</h1>
        <p className="lead">{casesIntro.lead}</p>
      </header>
      <div className="index">
        {cases.map((item) => (
          <Link href={`/cases/${item.slug}`} key={item.slug}>
            <span className="code">{item.code}</span>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
