type LeadNotice = {
  kind: string;
  company: string;
  contactName: string;
  phone: string;
  email: string;
  message: string;
};

export async function notifyLead(lead: LeadNotice): Promise<"sent" | "skipped" | "failed"> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const to = process.env.NOTIFY_EMAIL?.trim() ?? "";
  const from = process.env.NOTIFY_FROM?.trim() ?? "";
  if (apiKey === "" || to === "" || from === "") return "skipped";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `官网${lead.kind === "demo" ? "预约演示" : lead.kind === "message" ? "留言" : "资料下载"}：${lead.company}`,
        text: [
          `类型：${lead.kind}`,
          `公司：${lead.company}`,
          `联系人：${lead.contactName}`,
          `电话：${lead.phone}`,
          `邮箱：${lead.email || "未填"}`,
          `说明：${lead.message || "未填"}`,
        ].join("\n"),
      }),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
