import type { ReactNode } from "react";
import { Photo } from "@/components/Photo";
import type { PhotoRef } from "@/lib/media";

export function PageHero({
  kicker,
  title,
  lead,
  meta,
  nav,
  plateLabel,
  plate,
  image,
}: {
  kicker: ReactNode;
  title: string;
  lead?: string;
  meta?: string;
  nav?: ReactNode;
  plateLabel: string;
  plate: ReactNode;
  image?: PhotoRef;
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
        {image ? (
          <Photo photo={image} priority className="hero-photo" />
        ) : (
          <aside className="hero-plate">
            <p className="plate-label">{plateLabel}</p>
            {plate}
          </aside>
        )}
      </div>
    </section>
  );
}
