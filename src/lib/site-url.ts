export function siteUrl(): string {
  const fromEnv = process.env.SITE_URL?.trim().replace(/\/$/, "") ?? "";
  if (fromEnv !== "") return fromEnv;
  return "https://shuyuan-mes.apps.grok.bot";
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
