"use client";

import { FormEvent, useEffect, useState } from "react";
import type { UiCopy } from "@/lib/i18n";

const industryValues = ["SMT贴片", "移动电源", "智能物流", "电子组装", "机加与模具", "离散装配", "装备制造", "批次型制造", "芯片分选与测试", "其他"];

export function DemoForm({
  note,
  copy,
  kind = "demo",
}: {
  note: string;
  copy: UiCopy;
  kind?: "demo" | "message" | "download";
}) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [challenge, setChallenge] = useState({ id: "", question: "" });

  async function loadChallenge() {
    const response = await fetch("/api/challenge", { cache: "no-store" });
    if (!response.ok) return;
    const payload = (await response.json()) as { id: string; question: string };
    setChallenge(payload);
  }

  useEffect(() => {
    void loadChallenge();
  }, []);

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
          kind,
          company: data.get("company"),
          contactName: data.get("contactName"),
          phone: data.get("phone"),
          email: data.get("email"),
          industry: data.get("industry"),
          message: data.get("message"),
          website: data.get("website"),
          challengeId: challenge.id,
          challengeAnswer: data.get("challengeAnswer"),
        }),
      });
      const payload = (await response.json()) as { error?: string; downloadToken?: string };
      if (!response.ok) {
        setStatus(payload.error ?? copy.formFail);
        await loadChallenge();
        return;
      }
      form.reset();
      await loadChallenge();
      if (kind === "download" && payload.downloadToken) {
        window.location.href = `/api/materials?token=${encodeURIComponent(payload.downloadToken)}`;
        setStatus(copy.formDownloadOk);
        return;
      }
      setStatus(kind === "message" ? copy.formMessageOk : copy.formOk);
    } catch {
      setStatus(copy.formNetwork);
    } finally {
      setPending(false);
    }
  }

  const submitLabel =
    kind === "message" ? copy.formMessageSubmit : kind === "download" ? copy.formDownloadSubmit : copy.formSubmit;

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
      {kind === "demo" ? (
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
      ) : null}
      <label>
        {copy.formMessage}
        <textarea name="message" maxLength={2000} />
      </label>
      <label>
        {copy.formChallengeLabel}
        {challenge.question ? `：${challenge.question}` : ""}
        <input name="challengeAnswer" required inputMode="numeric" maxLength={8} />
      </label>
      <p className="form-note">{note}</p>
      <button className="btn" type="submit" disabled={pending || challenge.id === ""}>
        {pending ? copy.formPending : submitLabel}
      </button>
      <p className="status" role="status">
        {status}
      </p>
    </form>
  );
}
