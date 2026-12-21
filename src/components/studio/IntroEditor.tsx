"use client";

import type { DocumentKey } from "@/content/types";
import { SaveForm } from "@/components/studio/SaveForm";

export function IntroEditor({
  documentKey,
  intro,
  locale = "zh",
}: {
  documentKey: Extract<DocumentKey, "productsIntro" | "solutionsIntro" | "casesIntro" | "insightsIntro">;
  intro: { kicker: string; headline: string; lead: string };
  locale?: "zh" | "en";
}) {
  return (
    <SaveForm
      documentKey={documentKey}
      locale={locale}
      buildValue={(data) => ({
        kicker: String(data.get("kicker") ?? "").trim(),
        headline: String(data.get("headline") ?? "").trim(),
        lead: String(data.get("lead") ?? "").trim(),
      })}
    >
      <label>
        眉题
        <input name="kicker" defaultValue={intro.kicker} />
      </label>
      <label>
        标题
        <textarea name="headline" defaultValue={intro.headline} />
      </label>
      <label>
        导语
        <textarea name="lead" defaultValue={intro.lead} />
      </label>
    </SaveForm>
  );
}
