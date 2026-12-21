import type { Metadata } from "next";
import { DemoForm } from "@/components/DemoForm";
import { PageHero } from "@/components/PageHero";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const copy = getUi(await getLocale());
  const { contactPage } = await getPublicCatalog();
  return pageMetadata({ title: copy.bookDemo, description: contactPage.lead, path: "/contact" });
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
        image={await photoForSlot("page.contact")}
      />
      <div className="shell detail">
        <div className="form-panel">
          <DemoForm note={contactPage.formNote} copy={copy} />
          <h2>{copy.contactMessage}</h2>
          <DemoForm note={contactPage.formNote} copy={copy} kind="message" />
          <h2>{copy.contactDownload}</h2>
          <DemoForm note={contactPage.formNote} copy={copy} kind="download" />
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
