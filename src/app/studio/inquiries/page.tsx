import { listDemoRequests } from "@/lib/content";

const kindLabel: Record<string, string> = {
  demo: "预约演示",
  message: "留言",
  download: "资料下载",
};

export default async function StudioInquiriesPage() {
  const inquiries = await listDemoRequests();
  return (
    <main>
      <h1>线索记录</h1>
      <p className="lead">预约、留言和资料下载都会留在这里，仅已登录的站点负责人可以查看。</p>
      {inquiries.length === 0 ? (
        <p>还没有记录。</p>
      ) : (
        <table className="facts">
          <tbody>
            {inquiries.map((item) => (
              <tr key={item.id}>
                <th>{item.company}</th>
                <td>
                  {kindLabel[item.kind] ?? item.kind} · {item.contact_name} · {item.phone}
                  {item.email ? ` · ${item.email}` : ""}
                  {item.industry ? ` · ${item.industry}` : ""}
                  <br />
                  通知：{item.notify_status}
                  <br />
                  {item.message}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
