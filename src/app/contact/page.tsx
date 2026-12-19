import type { Metadata } from "next";
import { DemoForm } from "@/components/DemoForm";
import { PageHero } from "@/components/PageHero";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = { title: "预约演示" };

export default async function ContactPage() {
  const { contactPage, site } = await getCatalog();
  return (
    <main>
      <PageHero
        kicker={contactPage.kicker}
        title={contactPage.headline}
        lead={contactPage.lead}
        plateLabel="联系方式 · 示例"
        plate={
          <div className="plate-facts">
            <p>
              <span>主体</span>
              {site.legalName}
            </p>
            <p>
              <span>电话</span>
              {site.contactPhone}
            </p>
            <p>
              <span>邮箱</span>
              {site.contactEmail}
            </p>
            <p>
              <span>时间</span>
              {site.contactHours}
            </p>
          </div>
        }
      />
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
