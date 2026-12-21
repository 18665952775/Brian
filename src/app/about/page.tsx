import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { photos } from "@/lib/media";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const catalog = await getPublicCatalog();
  return pageMetadata({ title: getUi(await getLocale()).aboutTitle, description: catalog.about.lead, path: "/about" });
}

export default async function AboutPage() {
  const copy = getUi(await getLocale());
  const { about, site } = await getPublicCatalog();
  return (
    <main>
      <PageHero
        kicker={about.kicker}
        title={about.headline}
        lead={about.lead}
        plateLabel={copy.aboutPlate}
        plate={null}
        image={await photoForSlot("page.about")}
      />
      <div className="shell">
        <Photo photo={photos.desk} className="about-photo" />
        <table className="facts">
          <tbody>
            {about.facts.map((fact, index) => (
              <tr key={fact.label}>
                <th>{fact.label}</th>
                <td>{index === 0 ? site.legalName : fact.value}</td>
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
