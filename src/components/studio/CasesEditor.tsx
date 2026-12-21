"use client";

import { useState } from "react";
import type { CaseStudy } from "@/content/types";
import { SaveForm } from "@/components/studio/SaveForm";

export function CasesEditor({ cases, locale = "zh" }: { cases: CaseStudy[]; locale?: "zh" | "en" }) {
  const [items, setItems] = useState(cases);
  const [index, setIndex] = useState(0);
  const current = items[index];
  if (!current) return <p>还没有案例。</p>;

  function patch(partial: Partial<CaseStudy>) {
    setItems((list) => list.map((item, i) => (i === index ? { ...item, ...partial } : item)));
  }

  return (
    <SaveForm documentKey="cases" locale={locale} buildValue={() => items}>
      <p>
        <button
          type="button"
          onClick={() => {
            setItems((list) => [
              ...list,
              {
                slug: `case-${Date.now()}`,
                code: "NEW",
                title: "新案例",
                industry: "行业",
                location: "地点",
                summary: "请填写摘要",
                challenge: "请填写问题",
                work: "请填写交付",
                result: "请填写结果",
              },
            ]);
            setIndex(items.length);
          }}
        >
          新增案例
        </button>
        <button
          type="button"
          onClick={() => {
            if (items.length < 2) return;
            setItems((list) => list.filter((_, itemIndex) => itemIndex !== index));
            setIndex(0);
          }}
        >
          删除当前案例
        </button>
      </p>
      <label>
        路径标识
        <input value={current.slug} onChange={(event) => patch({ slug: event.target.value })} />
      </label>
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
