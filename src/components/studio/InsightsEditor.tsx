"use client";

import { useState } from "react";
import type { Insight } from "@/content/types";
import { SaveForm } from "@/components/studio/SaveForm";

export function InsightsEditor({ insights }: { insights: Insight[] }) {
  const [items, setItems] = useState(insights);
  const [index, setIndex] = useState(0);
  const current = items[index];
  if (!current) return <p>还没有资讯。</p>;

  function patch(partial: Partial<Insight>) {
    setItems((list) => list.map((item, i) => (i === index ? { ...item, ...partial } : item)));
  }

  return (
    <SaveForm documentKey="insights" buildValue={() => items}>
      <label>
        选择文章
        <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
          {items.map((item, itemIndex) => (
            <option key={item.slug} value={itemIndex}>
              {item.date} {item.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        日期
        <input value={current.date} onChange={(event) => patch({ date: event.target.value })} />
      </label>
      <label>
        分类
        <input value={current.category} onChange={(event) => patch({ category: event.target.value })} />
      </label>
      <label>
        标题
        <input value={current.title} onChange={(event) => patch({ title: event.target.value })} />
      </label>
      <label>
        摘要
        <textarea value={current.summary} onChange={(event) => patch({ summary: event.target.value })} />
      </label>
      <label>
        正文
        <textarea value={current.body} onChange={(event) => patch({ body: event.target.value })} />
      </label>
    </SaveForm>
  );
}
