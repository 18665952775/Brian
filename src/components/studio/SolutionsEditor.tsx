"use client";

import { useState } from "react";
import type { Solution } from "@/content/types";
import { lines, SaveForm } from "@/components/studio/SaveForm";

export function SolutionsEditor({ solutions }: { solutions: Solution[] }) {
  const [items, setItems] = useState(solutions);
  const [index, setIndex] = useState(0);
  const current = items[index];
  if (!current) return <p>还没有行业方案。</p>;

  function patch(partial: Partial<Solution>) {
    setItems((list) => list.map((item, i) => (i === index ? { ...item, ...partial } : item)));
  }

  return (
    <SaveForm documentKey="solutions" buildValue={() => items}>
      <label>
        选择方案
        <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
          {items.map((item, itemIndex) => (
            <option key={item.slug} value={itemIndex}>
              {item.code} {item.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        名称
        <input value={current.name} onChange={(event) => patch({ name: event.target.value })} />
      </label>
      <label>
        摘要
        <textarea value={current.summary} onChange={(event) => patch({ summary: event.target.value })} />
      </label>
      <label>
        正文
        <textarea value={current.body} onChange={(event) => patch({ body: event.target.value })} />
      </label>
      <label>
        常见问题（每行一条）
        <textarea value={current.pains.join("\n")} onChange={(event) => patch({ pains: lines(event.target.value) })} />
      </label>
      <label>
        实施要点（每行一条）
        <textarea
          value={current.approach.join("\n")}
          onChange={(event) => patch({ approach: lines(event.target.value) })}
        />
      </label>
    </SaveForm>
  );
}
