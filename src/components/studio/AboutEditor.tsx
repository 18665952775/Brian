"use client";

import type { AboutContent } from "@/content/types";
import { SaveForm } from "@/components/studio/SaveForm";

export function AboutEditor({ about, locale = "zh" }: { about: AboutContent; locale?: "zh" | "en" }) {
  return (
    <SaveForm
      documentKey="about"
      locale={locale}
      buildValue={(data) => ({
        ...about,
        kicker: String(data.get("kicker") ?? "").trim(),
        headline: String(data.get("headline") ?? "").trim(),
        lead: String(data.get("lead") ?? "").trim(),
        sections: about.sections.map((section, index) => ({
          title: String(data.get(`section-title-${index}`) ?? "").trim(),
          body: String(data.get(`section-body-${index}`) ?? "").trim(),
        })),
        facts: about.facts.map((fact, index) => ({
          label: fact.label,
          value: String(data.get(`fact-${index}`) ?? "").trim(),
        })),
      })}
    >
      <label>
        眉题
        <input name="kicker" defaultValue={about.kicker} />
      </label>
      <label>
        标题
        <input name="headline" defaultValue={about.headline} />
      </label>
      <label>
        导语
        <textarea name="lead" defaultValue={about.lead} />
      </label>
      {about.facts.map((fact, index) => (
        <label key={fact.label}>
          {fact.label}
          <input name={`fact-${index}`} defaultValue={fact.value} />
        </label>
      ))}
      {about.sections.map((section, index) => (
        <fieldset key={section.title}>
          <legend>段落 {index + 1}</legend>
          <input name={`section-title-${index}`} defaultValue={section.title} />
          <textarea name={`section-body-${index}`} defaultValue={section.body} />
        </fieldset>
      ))}
    </SaveForm>
  );
}
