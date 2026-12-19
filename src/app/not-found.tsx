import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell">
      <p className="kicker">404</p>
      <h1>没有这一页</h1>
      <p className="lead">目录里没有对应的模块、方案、案例或文章。</p>
      <p className="section">
        <Link className="btn" href="/">
          返回首页
        </Link>
      </p>
    </main>
  );
}
