"use client";

import { useState } from "react";
import type { Product } from "@/content/types";
import { lines, SaveForm } from "@/components/studio/SaveForm";

export function ProductsEditor({ products, locale = "zh" }: { products: Product[]; locale?: "zh" | "en" }) {
  const [items, setItems] = useState(products);
  const [index, setIndex] = useState(0);
  const current = items[index];

  if (!current) return <p>还没有产品模块。</p>;

  return (
    <SaveForm documentKey="products" locale={locale} buildValue={() => items}>
      <p>
        <button
          type="button"
          onClick={() => {
            const slug = `module-${Date.now()}`;
            setItems((list) => [
              ...list,
              { slug, code: "NEW", name: "新模块", summary: "请填写摘要", body: "请填写说明", capabilities: ["能力"], outcomes: ["结果"] },
            ]);
            setIndex(items.length);
          }}
        >
          新增模块
        </button>
        <button
          type="button"
          onClick={() => {
            if (items.length < 2) return;
            setItems((list) => list.filter((_, itemIndex) => itemIndex !== index));
            setIndex(0);
          }}
        >
          删除当前模块
        </button>
      </p>
      <label>
        路径标识
        <input
          value={current.slug}
          onChange={(event) =>
            setItems((list) => list.map((item, i) => (i === index ? { ...item, slug: event.target.value } : item)))
          }
        />
      </label>
      <label>
        选择模块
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
        <input
          value={current.name}
          onChange={(event) =>
            setItems((list) => list.map((item, i) => (i === index ? { ...item, name: event.target.value } : item)))
          }
        />
      </label>
      <label>
        摘要
        <textarea
          value={current.summary}
          onChange={(event) =>
            setItems((list) => list.map((item, i) => (i === index ? { ...item, summary: event.target.value } : item)))
          }
        />
      </label>
      <label>
        正文
        <textarea
          value={current.body}
          onChange={(event) =>
            setItems((list) => list.map((item, i) => (i === index ? { ...item, body: event.target.value } : item)))
          }
        />
      </label>
      <label>
        能力（每行一条）
        <textarea
          value={current.capabilities.join("\n")}
          onChange={(event) =>
            setItems((list) =>
              list.map((item, i) => (i === index ? { ...item, capabilities: lines(event.target.value) } : item)),
            )
          }
        />
      </label>
      <label>
        现场结果（每行一条）
        <textarea
          value={current.outcomes.join("\n")}
          onChange={(event) =>
            setItems((list) =>
              list.map((item, i) => (i === index ? { ...item, outcomes: lines(event.target.value) } : item)),
            )
          }
        />
      </label>
    </SaveForm>
  );
}
