"use client";

import { FormEvent, useState } from "react";
import type { UiCopy } from "@/lib/i18n";

const industryValues = ["SMT贴片", "移动电源", "物流", "电子组装", "机加与模具", "离散装配", "装备制造", "批次型制造", "其他"];

export function DemoForm({ note, copy }: { note: string; copy: UiCopy }) {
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
        setStatus(payload.error ?? copy.formFail);
        return;
      }
      form.reset();
      setStatus(copy.formOk);
    } catch {
      setStatus(copy.formNetwork);
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="hp">
        {copy.formWebsite}
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label>
        {copy.formCompany}
        <input name="company" required maxLength={120} />
      </label>
      <label>
        {copy.formContact}
        <input name="contactName" required maxLength={40} />
      </label>
      <label>
        {copy.formPhone}
        <input name="phone" required maxLength={40} />
      </label>
      <label>
        {copy.formEmail}
        <input name="email" type="email" maxLength={120} />
      </label>
      <label>
        {copy.formIndustry}
        <select name="industry" defaultValue="">
          <option value="">{copy.formChoose}</option>
          {industryValues.map((value, index) => (
            <option value={value} key={value}>
              {copy.industries[index]}
            </option>
          ))}
        </select>
      </label>
      <label>
        {copy.formMessage}
        <textarea name="message" maxLength={2000} />
      </label>
      <p className="form-note">{note}</p>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? copy.formPending : copy.formSubmit}
      </button>
      <p className="status" role="status">
        {status}
      </p>
    </form>
  );
}
