import type { SiteContent } from "@/content/types";

export function SiteFooter({ site }: { site: SiteContent }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-legal">{site.legalName}</p>
          <p>{site.tagline}</p>
          <p>{site.footerNote}</p>
          <div className="title-block" aria-hidden="true">
            <div>图号 SY-MES</div>
            <div>文本 示例</div>
            <div>语言 简体中文</div>
          </div>
        </div>
        <div>
          <p>{site.contactPhone}</p>
          <p>{site.contactEmail}</p>
          <p>{site.contactAddress}</p>
          <p>{site.contactHours}</p>
          <p>
            <a href="/studio">内容管理</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
