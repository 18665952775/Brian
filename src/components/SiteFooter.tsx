import type { SiteContent } from "@/content/types";

export function SiteFooter({ site }: { site: SiteContent }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-brand">
            <img src="/brand/logo.svg" alt="" width={32} height={32} />
            <span>{site.shortName}</span>
          </p>
          <p className="footer-legal">{site.legalName}</p>
          <p>{site.tagline}</p>
          <p>{site.footerNote}</p>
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
