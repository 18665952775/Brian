"use client";

import { FormEvent, useState } from "react";

export function DemoForm({ note }: { note: string }) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          company: data.get("company"),
          contactName: data.get("contactName"),
          phone: data.get("phone"),
          email: data.get("email"),
          industry: data.get("industry"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus(payload.error ?? "提交未成功，请稍后重试。");
        return;
      }
      form.reset();
      setStatus("已收到预约。站点负责人可在内容管理中查看。");
    } catch {
      setStatus("网络异常，请稍后重试。");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="hp">
        网站
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label>
        工厂或公司
        <input name="company" required maxLength={120} />
      </label>
      <label>
        联系人称呼
        <input name="contactName" required maxLength={40} />
      </label>
      <label>
        电话
        <input name="phone" required maxLength={40} />
      </label>
      <label>
        邮箱
        <input name="email" type="email" maxLength={120} />
      </label>
      <label>
        行业
        <select name="industry" defaultValue="">
          <option value="">请选择</option>
          <option value="电子组装">电子组装</option>
          <option value="机加与模具">机加与模具</option>
          <option value="离散装配">离散装配</option>
          <option value="装备制造">装备制造</option>
          <option value="批次型制造">批次型制造</option>
          <option value="其他">其他</option>
        </select>
      </label>
      <label>
        产线与希望演示的内容
        <textarea name="message" maxLength={2000} />
      </label>
      <p className="form-note">{note}</p>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "提交中…" : "提交预约"}
      </button>
      <p className="status" role="status">
        {status}
      </p>
    </form>
  );
}
