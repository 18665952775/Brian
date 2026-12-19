import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { getCatalog } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const about = await getCatalog();
  return { title: "关于", description: about.site.legalName };
}

export default async function AboutPage() {
  const { about, site } = await getCatalog();
  return (
    <main>
      <PageHero
        kicker={about.kicker}
        title={about.headline}
        lead={about.lead}
        plateLabel="主体信息 · 示例站点"
        plate={
          <div className="plate-facts">
            <p>
              <span>法定名称</span>
              {site.legalName}
            </p>
            <p>
              <span>简称</span>
              {site.shortName}
            </p>
            <p>
              <span>产品线</span>
              {site.productLine}
            </p>
          </div>
        }
      />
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
