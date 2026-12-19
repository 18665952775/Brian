import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog, getPublicCatalog } from "@/lib/content";
import { getUi, searchCatalog } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: getUi(locale).searchTitle };
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const locale = await getLocale();
  const copy = getUi(locale);
  const catalog = await getPublicCatalog();
  const source = await getCatalog();
  const query = (await searchParams).q?.trim() ?? "";
  const hits = searchCatalog(catalog, locale, query, source);

  return (
    <main className="shell search-page">
      <p className="kicker">{copy.search}</p>
      <h1>{copy.searchTitle}</h1>
      <p className="lead">{copy.searchLead}</p>
      <form className="search-form" action="/search" method="get" role="search">
        <label className="sr-only" htmlFor="search-page-q">
          {copy.search}
        </label>
        <input id="search-page-q" name="q" type="search" defaultValue={query} placeholder={copy.searchPlaceholder} />
        <button className="btn" type="submit">
          {copy.searchSubmit}
        </button>
      </form>
      {!query ? <p className="muted">{copy.searchEmpty}</p> : null}
      {query && hits.length === 0 ? <p className="muted">{copy.searchNone}</p> : null}
      {query && hits.length > 0 ? (
        <p className="muted">
          {hits.length} {copy.searchResults}
        </p>
      ) : null}
      <ul className="search-results">
        {hits.map((hit) => (
          <li key={hit.href}>
            <p className="kicker">{hit.kind}</p>
            <h2>
              <Link href={hit.href}>{hit.title}</Link>
            </h2>
            <p>{hit.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
