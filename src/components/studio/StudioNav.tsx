import Link from "next/link";

const links = [
  { href: "/studio", label: "总览" },
  { href: "/studio/site", label: "品牌与联系" },
  { href: "/studio/home", label: "首页" },
  { href: "/studio/products", label: "产品" },
  { href: "/studio/solutions", label: "方案" },
  { href: "/studio/cases", label: "案例" },
  { href: "/studio/insights", label: "资讯" },
  { href: "/studio/about", label: "关于" },
  { href: "/studio/contact", label: "演示页" },
  { href: "/studio/inquiries", label: "预约记录" },
  { href: "/studio/media", label: "图片" },
  { href: "/studio/backup", label: "备份" },
  { href: "/studio/ops", label: "运行记录" },
];

export function StudioNav() {
  return (
    <nav className="studio-nav" aria-label="内容管理">
      {links.map((link) => (
        <Link key={link.href} href={link.href}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
