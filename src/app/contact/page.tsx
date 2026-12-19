import type { Metadata } from "next";
import { DemoForm } from "@/components/DemoForm";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "预约演示" };

export default async function ContactPage() {
  const { contactPage, site } = await getCatalog();
  return (
    <main>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">{contactPage.kicker}</p>
          <h1>{contactPage.headline}</h1>
          <p className="lead">{contactPage.lead}</p>
        </div>
      </section>
      <div className="shell detail">
        <div className="form-panel">
          <DemoForm note={contactPage.formNote} />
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
