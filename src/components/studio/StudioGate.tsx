import Link from "next/link";
import { readViewer, viewerCanEdit } from "@/lib/viewer";

export async function StudioGate({ children }: { children: React.ReactNode }) {
  const viewer = await readViewer();
  if (!viewerCanEdit(viewer)) {
    return (
      <main className="shell">
        <p className="kicker">内容管理</p>
        <h1>需要已登录的站点负责人</h1>
        <p className="lead">
          公开页面只读取内容。修改内容需要以已登录身份打开本站。当前访问没有可用来改写数据的人员身份。
        </p>
        <p className="section">
          <Link className="btn" href="/">
            返回首页
          </Link>
        </p>
      </main>
    );
  }

  return (
    <>
      {viewer.verified && viewer.simulated ? (
        <div className="studio-banner">
          <p>本地预览使用模拟身份，并非真实登录。发布后以站点登录身份为准。</p>
        </div>
      ) : null}
      {children}
    </>
  );
}
