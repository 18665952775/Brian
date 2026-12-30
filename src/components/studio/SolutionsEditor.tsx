"use client";

import { useState } from "react";
import { hasSolutionExtras } from "@/content/solution-flows";
import type { Solution } from "@/content/types";
import { lines, SaveForm } from "@/components/studio/SaveForm";

export function SolutionsEditor({ solutions, locale = "zh" }: { solutions: Solution[]; locale?: "zh" | "en" }) {
  const [items, setItems] = useState(solutions);
  const [index, setIndex] = useState(0);
  const current = items[index];
  if (!current) return <p>还没有行业方案。</p>;

  function patch(partial: Partial<Solution>) {
    setItems((list) => list.map((item, i) => (i === index ? { ...item, ...partial } : item)));
  }

  return (
    <SaveForm documentKey="solutions" locale={locale} buildValue={() => items}>
      <p>
        <button
          type="button"
          onClick={() => {
            setItems((list) => [
              ...list,
              {
                slug: `solution-${Date.now()}`,
                code: "NEW",
                name: "新方案",
                summary: "请填写摘要",
                body: "请填写说明",
                pains: ["现场问题"],
                approach: ["进入方式"],
              },
            ]);
            setIndex(items.length);
          }}
        >
          新增方案
        </button>
        <button
          type="button"
          onClick={() => {
            if (items.length < 2) return;
            setItems((list) => list.filter((_, itemIndex) => itemIndex !== index));
            setIndex(0);
          }}
        >
          删除当前方案
        </button>
      </p>
      <label>
        路径标识
        <input value={current.slug} onChange={(event) => patch({ slug: event.target.value })} />
      </label>
      {hasSolutionExtras(current.slug) ? (
        <p className="muted">本方案的认证标注、产线与车间配图和流程图随路径标识 {current.slug} 显示，保存文案后会保留。修改路径标识后这些内容将不再显示。</p>
      ) : null}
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
