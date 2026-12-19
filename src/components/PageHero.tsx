import type { ReactNode } from "react";

export function PageHero({
  kicker,
  title,
  lead,
  meta,
  nav,
  plateLabel,
  plate,
}: {
  kicker: string;
  title: string;
  lead?: string;
  meta?: string;
  nav?: ReactNode;
  plateLabel: string;
  plate: ReactNode;
}) {
  return (
    <section className="tech-hero">
      <div className="shell tech-hero-grid">
        <div>
          <p className="kicker">{kicker}</p>
          <h1>{title}</h1>
          {meta ? <p className="meta-line">{meta}</p> : null}
          {lead ? <p className="lead">{lead}</p> : null}
          {nav}
        </div>
        <aside className="hero-plate">
          <p className="plate-label">{plateLabel}</p>
          {plate}
        </aside>
      </div>
    </section>
  );
}
