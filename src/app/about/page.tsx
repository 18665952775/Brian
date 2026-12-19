import type { Metadata } from "next";
import { getCatalog } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const about = await getCatalog();
  return { title: "关于", description: about.site.legalName };
}

export default async function AboutPage() {
  const { about, site } = await getCatalog();
  return (
    <main>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">{about.kicker}</p>
          <h1>{about.headline}</h1>
          <p className="lead">{about.lead}</p>
        </div>
      </section>
      <div className="shell">
        <table className="facts">
          <tbody>
            {about.facts.map((fact) => (
              <tr key={fact.label}>
                <th>{fact.label}</th>
                <td>{fact.label === "法定名称" ? site.legalName : fact.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="value-grid" style={{ marginTop: 20 }}>
          {about.sections.map((section) => (
            <article className="value-card" key={section.title}>
              <h3>{section.title}</h3>
              <p>{section.body}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
