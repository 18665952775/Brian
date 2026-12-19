import type { SiteContent } from "@/content/types";

export function SiteFooter({ site }: { site: SiteContent }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-brand">
            <img src="/brand/logo.svg" alt="" width={28} height={28} />
            <span>{site.shortName}</span>
          </p>
          <p className="footer-legal">{site.legalName}</p>
          <p>{site.tagline}</p>
          <p>{site.footerNote}</p>
          <p className="sample-note">{site.sampleNotice}</p>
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
