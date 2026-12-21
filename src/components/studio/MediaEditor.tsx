"use client";

import { FormEvent, useState } from "react";

export function MediaEditor({
  slots,
}: {
  slots: { slot: string; label: string; preview: string }[];
}) {
  const [status, setStatus] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const response = await fetch("/api/studio/media", { method: "POST", body: new FormData(form) });
    const payload = (await response.json()) as { error?: string };
    setStatus(response.ok ? "图片已替换。刷新公开页面即可看到。" : payload.error ?? "上传失败。");
  }

  return (
    <div>
      {slots.map((item) => (
        <form className="form" key={item.slot} onSubmit={onSubmit}>
          <h2>{item.label}</h2>
          <img src={item.preview} alt="" width={320} height={180} />
          <input type="hidden" name="slot" value={item.slot} />
          <label>
            选择图片
            <input name="file" type="file" accept="image/jpeg,image/png,image/webp" required />
          </label>
          <button className="btn" type="submit">
            替换这张图
          </button>
        </form>
      ))}
      <p className="status" role="status">
        {status}
      </p>
    </div>
  );
}
