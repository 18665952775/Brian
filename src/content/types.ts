export type NavItem = { href: string; label: string };

export type SiteContent = {
  legalName: string;
  shortName: string;
  productLine: string;
  tagline: string;
  sampleNotice: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  contactHours: string;
  footerNote: string;
  nav: NavItem[];
};

export type HomeContent = {
  kicker: string;
  headline: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  stripLabel: string;
  stripRows: { code: string; station: string; state: string }[];
  metrics: { value: string; label: string }[];
  principles: { code: string; title: string; body: string }[];
  closingTitle: string;
  closingBody: string;
};

export type Product = {
  slug: string;
  code: string;
  name: string;
  summary: string;
  body: string;
  capabilities: string[];
  outcomes: string[];
  /** Slug of the top-level system this module belongs to. Absent on systems. */
  parent?: string;
  /** Content lives on the parent system page; this module's URL redirects there. */
  merged?: boolean;
};

export type Solution = {
  slug: string;
  code: string;
  name: string;
  summary: string;
  body: string;
  pains: string[];
  approach: string[];
};

export type CaseStudy = {
  slug: string;
  code: string;
  title: string;
  industry: string;
  location: string;
  summary: string;
  challenge: string;
  work: string;
  result: string;
};

export type Insight = {
  slug: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  body: string;
};

export type AboutContent = {
  kicker: string;
  headline: string;
  lead: string;
  sections: { title: string; body: string }[];
  facts: { label: string; value: string }[];
};

export type ContactPageContent = {
  kicker: string;
  headline: string;
  lead: string;
  formNote: string;
};

export type Catalog = {
  site: SiteContent;
  home: HomeContent;
  productsIntro: { kicker: string; headline: string; lead: string };
  solutionsIntro: { kicker: string; headline: string; lead: string };
  casesIntro: { kicker: string; headline: string; lead: string };
  insightsIntro: { kicker: string; headline: string; lead: string };
  about: AboutContent;
  contactPage: ContactPageContent;
  products: Product[];
  solutions: Solution[];
  cases: CaseStudy[];
  insights: Insight[];
};

export const DOCUMENT_KEYS = [
  "site",
  "home",
  "productsIntro",
  "solutionsIntro",
  "casesIntro",
  "insightsIntro",
  "about",
  "contactPage",
  "products",
  "solutions",
  "cases",
  "insights",
] as const;

export type DocumentKey = (typeof DOCUMENT_KEYS)[number];
