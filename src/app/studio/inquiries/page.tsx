import { listDemoRequests } from "@/lib/content";

export default async function StudioInquiriesPage() {
  const inquiries = await listDemoRequests();
  return (
    <main>
      <h1>预约记录</h1>
      <p className="lead">这些记录来自公开演示表单，仅已登录的站点负责人可以查看。</p>
      {inquiries.length === 0 ? (
        <p>还没有预约。</p>
      ) : (
        <table className="facts">
          <tbody>
            {inquiries.map((item) => (
              <tr key={item.id}>
                <th>{item.company}</th>
                <td>
                  {item.contact_name} · {item.phone}
                  {item.email ? ` · ${item.email}` : ""}
                  {item.industry ? ` · ${item.industry}` : ""}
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
