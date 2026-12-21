"use client";

import type { SiteContent } from "@/content/types";
import { SaveForm } from "@/components/studio/SaveForm";

export function SiteEditor({ site, locale = "zh" }: { site: SiteContent; locale?: "zh" | "en" }) {
  return (
    <SaveForm
      documentKey="site"
      locale={locale}
      buildValue={(data) => ({
        ...site,
        legalName: String(data.get("legalName") ?? "").trim(),
        shortName: String(data.get("shortName") ?? "").trim(),
        productLine: String(data.get("productLine") ?? "").trim(),
        tagline: String(data.get("tagline") ?? "").trim(),
        sampleNotice: String(data.get("sampleNotice") ?? "").trim(),
        contactPhone: String(data.get("contactPhone") ?? "").trim(),
        contactEmail: String(data.get("contactEmail") ?? "").trim(),
        contactAddress: String(data.get("contactAddress") ?? "").trim(),
        contactHours: String(data.get("contactHours") ?? "").trim(),
        footerNote: String(data.get("footerNote") ?? "").trim(),
      })}
    >
      <label>
        法定名称
        <input name="legalName" defaultValue={site.legalName} required />
      </label>
      <label>
        页眉简称
        <input name="shortName" defaultValue={site.shortName} required />
      </label>
      <label>
        产品线字样
        <input name="productLine" defaultValue={site.productLine} required />
      </label>
      <label>
        一句话介绍
        <textarea name="tagline" defaultValue={site.tagline} required />
      </label>
      <label>
        示例数据提示
        <textarea name="sampleNotice" defaultValue={site.sampleNotice} required />
      </label>
      <label>
        电话
        <input name="contactPhone" defaultValue={site.contactPhone} />
      </label>
      <label>
        邮箱
        <input name="contactEmail" defaultValue={site.contactEmail} />
      </label>
      <label>
        地址
        <input name="contactAddress" defaultValue={site.contactAddress} />
      </label>
      <label>
        接待时间
        <input name="contactHours" defaultValue={site.contactHours} />
      </label>
      <label>
        页脚说明
        <input name="footerNote" defaultValue={site.footerNote} />
      </label>
    </SaveForm>
  );
}
