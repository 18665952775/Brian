import { findDownload, getPublicCatalog } from "@/lib/content";
import { productTree } from "@/lib/products";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token")?.trim() ?? "";
  if (!(await findDownload(token))) {
    return Response.json({ error: "下载凭证无效。" }, { status: 404 });
  }
  const catalog = await getPublicCatalog();
  const lines = [
    catalog.site.legalName,
    catalog.site.tagline,
    "",
    catalog.site.sampleNotice,
    "",
    ...productTree(catalog.products).flatMap(({ system, modules }) => [
      `${system.name}：${system.summary}`,
      ...modules.map((item) => `  - ${item.name}：${item.summary}`),
    ]),
    "",
    `${catalog.site.contactPhone} ${catalog.site.contactEmail}`,
    catalog.site.contactAddress,
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "content-disposition": 'attachment; filename="shuyuan-mes-brief.txt"',
      "cache-control": "no-store",
    },
  });
}
