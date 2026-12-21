"use client";

import { FormEvent, useState } from "react";

export function BackupPanel() {
  const [status, setStatus] = useState("");

  async function download() {
    const response = await fetch("/api/studio/backup");
    if (!response.ok) {
      setStatus("导出失败。");
      return;
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "site-content-backup.json";
    link.click();
    URL.revokeObjectURL(url);
    setStatus("已导出当前内容。");
  }

  async function restore(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const file = new FormData(event.currentTarget).get("file");
    if (!(file instanceof File)) return;
    const text = await file.text();
    const response = await fetch("/api/studio/backup", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: text,
    });
    const payload = (await response.json()) as { error?: string };
    setStatus(response.ok ? "内容已恢复。" : payload.error ?? "恢复失败。");
  }

  return (
    <div>
      <p>
        <button className="btn" type="button" onClick={download}>
          导出内容备份
        </button>
      </p>
      <form className="form" onSubmit={restore}>
        <label>
          选择备份文件
          <input name="file" type="file" accept="application/json" required />
        </label>
        <button className="btn" type="submit">
          恢复备份
        </button>
      </form>
      <p className="status" role="status">
        {status}
      </p>
    </div>
  );
}
