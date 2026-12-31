import type { Metadata } from "next";
import { LocaleLink } from "@/components/LocaleLink";
import { getCatalog, getPublicCatalog } from "@/lib/content";
import { getUi, searchCatalog } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { productTree } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({ title: getUi(locale).searchTitle, description: getUi(locale).searchLead, path: "/search" });
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const locale = await getLocale();
  const copy = getUi(locale);
  const catalog = await getPublicCatalog();
  const source = await getCatalog(locale);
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
      <form className="search-form" action={locale === "en" ? "/en/search" : "/search"} method="get" role="search">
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
                <LocaleLink href={hit.href}>{hit.title}</LocaleLink>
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
                  <LocaleLink href={page.href}>{page.title}</LocaleLink>
                </h2>
                <p>{page.summary}</p>
              </li>
            ))}
          </ul>
          <h2>{copy.products}</h2>
          <ul className="search-browse-links">
            {productTree(catalog.products).map(({ system }) => (
              <li key={system.slug}>
                <LocaleLink href={`/products/${system.slug}`}>{system.name}</LocaleLink>
              </li>
            ))}
          </ul>
          {productTree(catalog.products)
            .filter(({ modules }) => modules.length > 0)
            .map(({ system, modules }) => (
              <div className="search-browse-group" key={system.slug}>
                <h3>
                  {system.name} · {copy.systemModules}
                </h3>
                <ul className="search-browse-links">
                  {modules.map((item) => (
                    <li key={item.slug}>
                      <LocaleLink href={`/products/${item.slug}`}>{item.name}</LocaleLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          <h2>{copy.solutions}</h2>
          <ul className="search-browse-links">
            {catalog.solutions.map((item) => (
              <li key={item.slug}>
                <LocaleLink href={`/solutions/${item.slug}`}>{item.name}</LocaleLink>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
