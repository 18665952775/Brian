import type { Metadata } from "next";
import { DemoForm } from "@/components/DemoForm";
import { PageHero } from "@/components/PageHero";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { photos } from "@/lib/media";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getUi(await getLocale()).bookDemo };
}

export default async function ContactPage() {
  const locale = await getLocale();
  const copy = getUi(locale);
  const { contactPage, site } = await getPublicCatalog();
  return (
    <main>
      <PageHero
        kicker={contactPage.kicker}
        title={contactPage.headline}
        lead={contactPage.lead}
        plateLabel={copy.contactSample}
        plate={null}
        image={photos.desk}
      />
      <div className="shell detail">
        <div className="form-panel">
          <DemoForm note={contactPage.formNote} copy={copy} />
        </div>
        <aside className="side-card">
          <h2>{site.legalName}</h2>
          <ul>
            <li>{site.contactPhone}</li>
            <li>{site.contactEmail}</li>
            <li>{site.contactAddress}</li>
            <li>{site.contactHours}</li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
