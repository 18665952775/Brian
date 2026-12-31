import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CertBadge, ProcessFlow } from "@/components/ProcessFlow";
import { solutionExtras } from "@/content/solution-flows";
import { getPublicCatalog } from "@/lib/content";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { solutionPhoto } from "@/lib/media";
import { photoForSlot } from "@/lib/media-store";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const copy = getUi(await getLocale());
  const { solutions } = await getPublicCatalog();
  const item = solutions.find((solution) => solution.slug === slug);
  return pageMetadata({ title: item?.name ?? copy.solutions, description: item?.summary ?? copy.solutions, path: `/solutions/${slug}` });
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const copy = getUi(locale);
  const { solutions } = await getPublicCatalog();
  const item = solutions.find((solution) => solution.slug === slug);
  if (!item) notFound();
  const extras = solutionExtras(item.slug, locale);

  return (
    <main>
      <PageHero
        kicker={`${item.code} · ${extras ? copy.solutionKickerPlain : copy.solutionKicker}`}
        title={item.name}
        lead={item.summary}
        plateLabel={copy.alignFirst}
        plate={null}
        image={await photoForSlot(`solution.${item.slug}`, solutionPhoto(item.slug))}
        nav={
          extras ? (
            <>
              <CertBadge label={extras.badge} />
              <nav className="subnav" aria-label={copy.pageContents}>
                {extras.flows.map((flow) => (
                  <a href={`#${flow.id}`} key={flow.id}>
                    {flow.title}
                  </a>
                ))}
              </nav>
            </>
          ) : undefined
        }
      />
      <div className={extras ? "shell detail has-flows" : "shell detail"}>
        <div className="panel prose">
          <h2>{copy.solutionBody}</h2>
          <p>{item.body}</p>
        </div>
        <aside className="side-stack">
          <div className="side-card">
            <h2>{copy.commonPains}</h2>
            <ul>
              {item.pains.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="side-card">
            <h2>{copy.alignFirst}</h2>
            <ul>
              {item.approach.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      {extras ? (
        <>
          <div className="band-inner flow-gallery">
            {extras.gallery.map(({ photo, caption }) => (
              <div className="flow-gallery-item" key={photo.src}>
                <Photo photo={photo} className="flow-gallery-photo" />
                <p className="flow-gallery-caption">{caption}</p>
              </div>
            ))}
          </div>
          {extras.flows.map((flow, index) => (
            <ProcessFlow flow={flow} copy={copy} alt={index % 2 === 0} key={flow.id} />
          ))}
        </>
      ) : null}
    </main>
  );
}
