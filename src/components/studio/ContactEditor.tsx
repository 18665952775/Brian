"use client";

import type { ContactPageContent } from "@/content/types";
import { SaveForm } from "@/components/studio/SaveForm";

export function ContactEditor({ contactPage, locale = "zh" }: { contactPage: ContactPageContent; locale?: "zh" | "en" }) {
  return (
    <SaveForm
      documentKey="contactPage"
      locale={locale}
      buildValue={(data) => ({
        kicker: String(data.get("kicker") ?? "").trim(),
        headline: String(data.get("headline") ?? "").trim(),
        lead: String(data.get("lead") ?? "").trim(),
        formNote: String(data.get("formNote") ?? "").trim(),
      })}
    >
      <label>
        眉题
        <input name="kicker" defaultValue={contactPage.kicker} />
      </label>
      <label>
        标题
        <textarea name="headline" defaultValue={contactPage.headline} />
      </label>
      <label>
        导语
        <textarea name="lead" defaultValue={contactPage.lead} />
      </label>
      <label>
        表单说明
        <textarea name="formNote" defaultValue={contactPage.formNote} />
      </label>
    </SaveForm>
  );
}
