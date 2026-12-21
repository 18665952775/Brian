"use client";

import type { HomeContent } from "@/content/types";
import { SaveForm } from "@/components/studio/SaveForm";

export function HomeEditor({ home, locale = "zh" }: { home: HomeContent; locale?: "zh" | "en" }) {
  return (
    <SaveForm
      documentKey="home"
      locale={locale}
      buildValue={(data) => ({
        ...home,
        kicker: String(data.get("kicker") ?? "").trim(),
        headline: String(data.get("headline") ?? "").trim(),
        lead: String(data.get("lead") ?? "").trim(),
        primaryCta: String(data.get("primaryCta") ?? "").trim(),
        secondaryCta: String(data.get("secondaryCta") ?? "").trim(),
        stripLabel: String(data.get("stripLabel") ?? "").trim(),
        closingTitle: String(data.get("closingTitle") ?? "").trim(),
        closingBody: String(data.get("closingBody") ?? "").trim(),
        metrics: home.metrics.map((item, index) => ({
          value: item.value,
          label: String(data.get(`metric-${index}`) ?? "").trim(),
        })),
        principles: home.principles.map((item, index) => ({
          code: item.code,
          title: String(data.get(`principle-title-${index}`) ?? "").trim(),
          body: String(data.get(`principle-body-${index}`) ?? "").trim(),
        })),
        stripRows: home.stripRows.map((item, index) => ({
          code: String(data.get(`strip-code-${index}`) ?? "").trim(),
          station: String(data.get(`strip-station-${index}`) ?? "").trim(),
          state: String(data.get(`strip-state-${index}`) ?? "").trim(),
        })),
      })}
    >
      <label>
        眉题
        <input name="kicker" defaultValue={home.kicker} />
      </label>
      <label>
        主标题
        <textarea name="headline" defaultValue={home.headline} />
      </label>
      <label>
        导语
        <textarea name="lead" defaultValue={home.lead} />
      </label>
      <label>
        主按钮
        <input name="primaryCta" defaultValue={home.primaryCta} />
      </label>
      <label>
        次按钮
        <input name="secondaryCta" defaultValue={home.secondaryCta} />
      </label>
      <label>
        示意工单标题
        <input name="stripLabel" defaultValue={home.stripLabel} />
      </label>
      {home.stripRows.map((row, index) => (
        <fieldset key={row.code}>
          <legend>示意工单 {index + 1}</legend>
          <input name={`strip-code-${index}`} defaultValue={row.code} />
          <input name={`strip-station-${index}`} defaultValue={row.station} />
          <input name={`strip-state-${index}`} defaultValue={row.state} />
        </fieldset>
      ))}
      {home.metrics.map((item, index) => (
        <label key={item.value}>
          要点 {item.value}
          <textarea name={`metric-${index}`} defaultValue={item.label} />
        </label>
      ))}
      {home.principles.map((item, index) => (
        <fieldset key={item.code}>
          <legend>原则 {item.code}</legend>
          <input name={`principle-title-${index}`} defaultValue={item.title} />
          <textarea name={`principle-body-${index}`} defaultValue={item.body} />
        </fieldset>
      ))}
      <label>
        底部标题
        <input name="closingTitle" defaultValue={home.closingTitle} />
      </label>
      <label>
        底部说明
        <textarea name="closingBody" defaultValue={home.closingBody} />
      </label>
    </SaveForm>
  );
}
