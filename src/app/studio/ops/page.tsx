import { listFormEvents } from "@/lib/ops";
import { migrationStatus, sql } from "@/lib/db";

export default async function StudioOpsPage() {
  const started = Date.now();
  await sql("select 1 as ok");
  const databaseMs = Date.now() - started;
  const events = await listFormEvents();
  const migrations = await migrationStatus();
  return (
    <main>
      <h1>运行记录</h1>
      <p className="lead">数据库探测耗时 {databaseMs} 毫秒。下面是最近的表单提交结果。</p>
      <p className="muted">
        内容库迁移：已应用到 {migrations.latest || "无"}。
        {migrations.pending.length > 0 ? `待应用：${migrations.pending.join("、")}。` : "全部迁移已应用。"}
        {migrations.error ? `最近一次失败：${migrations.error}` : ""}
      </p>
      {events.length === 0 ? (
        <p>还没有表单记录。</p>
      ) : (
        <table className="facts">
          <tbody>
            {events.map((item) => (
              <tr key={item.id}>
                <th>{item.kind}</th>
                <td>
                  {item.ok ? "成功" : "失败"} · {item.detail} ·{" "}
                  {new Date(item.created_at).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
