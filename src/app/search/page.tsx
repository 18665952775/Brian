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
  const pages = [
    { href: "/", title: catalog.home.headline, summary: catalog.home.lead },
    { href: "/products", title: catalog.productsIntro.headline, summary: catalog.productsIntro.lead },
    { href: "/solutions", title: catalog.solutionsIntro.headline, summary: catalog.solutionsIntro.lead },
    { href: "/cases", title: catalog.casesIntro.headline, summary: catalog.casesIntro.lead },
    { href: "/insights", title: catalog.insightsIntro.headline, summary: catalog.insightsIntro.lead },
    { href: "/about", title: catalog.about.headline, summary: catalog.about.lead },
    { href: "/contact", title: catalog.contactPage.headline, summary: catalog.contactPage.lead },
  ];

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
      {query ? (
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
      ) : (
        <section className="search-browse">
          <h2>{copy.searchBrowse}</h2>
          <ul className="search-results">
            {pages.map((page) => (
              <li key={page.href}>
                <p className="kicker">{copy.kindPage}</p>
                <h2>
                  <Link href={page.href}>{page.title}</Link>
                </h2>
                <p>{page.summary}</p>
              </li>
            ))}
          </ul>
          <h2>{copy.products}</h2>
          <ul className="search-browse-links">
            {catalog.products.map((item) => (
              <li key={item.slug}>
                <Link href={`/products/${item.slug}`}>{item.name}</Link>
              </li>
            ))}
          </ul>
          <h2>{copy.solutions}</h2>
          <ul className="search-browse-links">
            {catalog.solutions.map((item) => (
              <li key={item.slug}>
                <Link href={`/solutions/${item.slug}`}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
