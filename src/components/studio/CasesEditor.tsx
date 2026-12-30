"use client";

import { useState } from "react";
import type { CaseStudy } from "@/content/types";
import { SaveForm } from "@/components/studio/SaveForm";

export function CasesEditor({ cases }: { cases: CaseStudy[] }) {
  const [items, setItems] = useState(cases);
  const [index, setIndex] = useState(0);
  const current = items[index];
  if (!current) return <p>还没有案例。</p>;

  function patch(partial: Partial<CaseStudy>) {
    setItems((list) => list.map((item, i) => (i === index ? { ...item, ...partial } : item)));
  }

  return (
    <SaveForm documentKey="cases" buildValue={() => items}>
      <label>
        选择案例
        <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
          {items.map((item, itemIndex) => (
            <option key={item.slug} value={itemIndex}>
              {item.code} {item.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        标题
        <input value={current.title} onChange={(event) => patch({ title: event.target.value })} />
      </label>
      <label>
        行业
        <input value={current.industry} onChange={(event) => patch({ industry: event.target.value })} />
      </label>
      <label>
        地点
        <input value={current.location} onChange={(event) => patch({ location: event.target.value })} />
      </label>
      <label>
        摘要
        <textarea value={current.summary} onChange={(event) => patch({ summary: event.target.value })} />
      </label>
      <label>
        问题
        <textarea value={current.challenge} onChange={(event) => patch({ challenge: event.target.value })} />
      </label>
      <label>
        交付
        <textarea value={current.work} onChange={(event) => patch({ work: event.target.value })} />
      </label>
      <label>
        结果
        <textarea value={current.result} onChange={(event) => patch({ result: event.target.value })} />
      </label>
    </SaveForm>
  );
}
