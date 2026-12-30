import { getCatalog, listDemoRequests } from "@/lib/content";

export default async function StudioHomePage() {
  const catalog = await getCatalog();
  const inquiries = await listDemoRequests();
  return (
    <main>
      <h1>更新站点内容</h1>
      <p className="lead">
        品牌、页面文案、模块、方案、案例和资讯都存在内容库中。保存后公开页面读取新内容，不必改页面代码。当前法定名称：
        {catalog.site.legalName}
      </p>
      <p className="muted">预约记录 {inquiries.length} 条。示例数据请在替换为正式内容后更新页顶提示。</p>
    </main>
  );
}
