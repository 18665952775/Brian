"use client";

import { useState } from "react";
import type { Insight } from "@/content/types";
import { SaveForm } from "@/components/studio/SaveForm";

export function InsightsEditor({ insights, locale = "zh" }: { insights: Insight[]; locale?: "zh" | "en" }) {
  const [items, setItems] = useState(insights);
  const [index, setIndex] = useState(0);
  const current = items[index];
  if (!current) return <p>还没有资讯。</p>;

  function patch(partial: Partial<Insight>) {
    setItems((list) => list.map((item, i) => (i === index ? { ...item, ...partial } : item)));
  }

  return (
    <SaveForm documentKey="insights" locale={locale} buildValue={() => items}>
      <p>
        <button
          type="button"
          onClick={() => {
            setItems((list) => [
              ...list,
              {
                slug: `note-${Date.now()}`,
                date: "2026-12-21",
                category: "资讯",
                title: "新文章",
                summary: "请填写摘要",
                body: "请填写正文",
              },
            ]);
            setIndex(items.length);
          }}
        >
          新增文章
        </button>
        <button
          type="button"
          onClick={() => {
            if (items.length < 2) return;
            setItems((list) => list.filter((_, itemIndex) => itemIndex !== index));
            setIndex(0);
          }}
        >
          删除当前文章
        </button>
      </p>
      <label>
        路径标识
        <input value={current.slug} onChange={(event) => patch({ slug: event.target.value })} />
      </label>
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
