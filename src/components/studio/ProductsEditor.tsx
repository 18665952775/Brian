"use client";

import { useState } from "react";
import type { Product } from "@/content/types";
import { lines, SaveForm } from "@/components/studio/SaveForm";

export function ProductsEditor({ products }: { products: Product[] }) {
  const [items, setItems] = useState(products);
  const [index, setIndex] = useState(0);
  const current = items[index];

  if (!current) return <p>还没有产品模块。</p>;

  return (
    <SaveForm documentKey="products" buildValue={() => items}>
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
