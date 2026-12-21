"use client";

import { FormEvent, ReactNode, useState } from "react";
import type { DocumentKey } from "@/content/types";

export function SaveForm({
  documentKey,
  locale = "zh",
  buildValue,
  children,
}: {
  documentKey: DocumentKey;
  locale?: "zh" | "en";
  buildValue: (data: FormData) => unknown;
  children: ReactNode;
}) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = buildValue(new FormData(event.currentTarget));
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/studio", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: documentKey, value, locale }),
      });
      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        setStatus(payload.error ?? "保存失败。");
        return;
      }
      setStatus("已保存。打开对应公开页面即可看到更新。");
    } catch {
      setStatus("网络异常，保存失败。");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="studio" onSubmit={onSubmit}>
      {children}
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "保存中…" : "保存"}
      </button>
      <p className="status" role="status">
        {status}
      </p>
    </form>
  );
}

export function lines(value: FormDataEntryValue | string | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}
