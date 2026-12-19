import type { Metadata } from "next";
import { DemoForm } from "@/components/DemoForm";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "预约演示" };

export default async function ContactPage() {
  const { contactPage, site } = await getCatalog();
  return (
    <main className="shell">
      <header className="page-intro">
        <p className="kicker">{contactPage.kicker}</p>
        <h1>{contactPage.headline}</h1>
        <p className="lead">{contactPage.lead}</p>
      </header>
      <div className="detail section">
        <DemoForm note={contactPage.formNote} />
        <aside className="side-list">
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
