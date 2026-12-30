"use client";

import { useState } from "react";
import type { Product } from "@/content/types";
import { lines, SaveForm } from "@/components/studio/SaveForm";
import { DEFAULT_SYSTEM, productTree } from "@/lib/products";

export function ProductsEditor({ products, locale = "zh" }: { products: Product[]; locale?: "zh" | "en" }) {
  const [items, setItems] = useState(products);
  const [index, setIndex] = useState(0);
  const current = items[index];

  if (!current) return <p>还没有产品模块。</p>;

  const tree = productTree(items);
  const systems = tree.map((node) => node.system);
  const hasChildren = !current.parent && items.some((item) => item.parent === current.slug);
  const defaultParent = (systems.find((item) => item.slug === DEFAULT_SYSTEM) ?? systems[0]).slug;

  function patch(change: Partial<Product>) {
    setItems((list) => list.map((item, i) => (i === index ? { ...item, ...change } : item)));
  }

  function add(parent?: string) {
    const entry: Product = {
      slug: `${parent ? "module" : "system"}-${Date.now()}`,
      code: "NEW",
      name: parent ? "新模块" : "新系统",
      summary: "请填写摘要",
      body: "请填写说明",
      capabilities: ["能力"],
      outcomes: ["结果"],
      ...(parent ? { parent } : {}),
    };
    setItems((list) => [...list, entry]);
    setIndex(items.length);
  }

  function rename(slug: string) {
    setItems((list) =>
      list.map((item, i) => {
        if (i === index) return { ...item, slug };
        return !current.parent && item.parent === current.slug ? { ...item, parent: slug } : item;
      }),
    );
  }

  function option(item: Product, prefix = "") {
    const itemIndex = items.indexOf(item);
    return (
      <option key={itemIndex} value={itemIndex}>
        {prefix}
        {item.code} {item.name}
      </option>
    );
  }

  return (
    <SaveForm documentKey="products" locale={locale} buildValue={() => items}>
      <p className="studio-actions">
        <button type="button" onClick={() => add()}>
          新增一级系统
        </button>
        <button type="button" onClick={() => add(current.parent ?? (current.slug || defaultParent))}>
          新增模块
        </button>
        <button
          type="button"
          disabled={items.length < 2 || hasChildren || (!current.parent && systems.length < 2)}
          onClick={() => {
            setItems((list) => list.filter((_, itemIndex) => itemIndex !== index));
            setIndex(0);
          }}
        >
          删除当前条目
        </button>
      </p>
      {hasChildren ? <p className="muted">该系统下还有模块，先移走或删除这些模块才能删除系统。</p> : null}
      <label>
        选择系统或模块
        <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
          {tree.map(({ system, modules, merged }) => [
            option(system),
            ...modules.map((item) => option(item, "　└ ")),
            ...merged.map((item) => option(item, "　└ （已并入）")),
          ])}
        </select>
      </label>
      <label>
        所属层级
        <select
          value={current.parent ?? ""}
          disabled={hasChildren || (!current.parent && systems.length < 2)}
          onChange={(event) => {
            const parent = event.target.value;
            patch(parent ? { parent } : { parent: undefined, merged: undefined });
          }}
        >
          <option value="">一级系统</option>
          {systems
            .filter((item) => item !== current)
            .map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} 下的模块
              </option>
            ))}
        </select>
      </label>
      {current.parent ? (
        <label className="studio-check">
          <input
            type="checkbox"
            checked={current.merged === true}
            onChange={(event) => patch({ merged: event.target.checked || undefined })}
          />
          并入所属系统页面（不单独展示，访问此网址会跳转到系统页，内容请在系统条目中维护）
        </label>
      ) : null}
      <label>
        路径标识
        <input value={current.slug} onChange={(event) => rename(event.target.value)} />
      </label>
      <label>
        编号
        <input value={current.code} onChange={(event) => patch({ code: event.target.value })} />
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
        能力（每行一条）
        <textarea
          value={current.capabilities.join("\n")}
          onChange={(event) => patch({ capabilities: lines(event.target.value) })}
        />
      </label>
      <label>
        现场结果（每行一条）
        <textarea
          value={current.outcomes.join("\n")}
          onChange={(event) => patch({ outcomes: lines(event.target.value) })}
        />
      </label>
    </SaveForm>
  );
}
