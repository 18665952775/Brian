import { readFile } from "node:fs/promises";

const origin = (process.env.PREVIEW_ORIGIN ?? "http://127.0.0.1:3000").replace(/\/$/, "");

const staticPaths = [
  "/",
  "/products",
  "/solutions",
  "/cases",
  "/insights",
  "/about",
  "/contact",
  "/studio",
  "/studio/site",
  "/studio/home",
  "/studio/products",
  "/studio/solutions",
  "/studio/cases",
  "/studio/insights",
  "/studio/about",
  "/studio/contact",
  "/studio/inquiries",
];

function slugs(items) {
  return Array.isArray(items) ? items.map((item) => item?.slug).filter(Boolean) : [];
}

async function routeList() {
  const seed = JSON.parse(await readFile(new URL("../src/content/seed.json", import.meta.url), "utf8"));
  return [
    ...staticPaths,
    ...slugs(seed.products).map((slug) => `/products/${slug}`),
    ...slugs(seed.solutions).map((slug) => `/solutions/${slug}`),
    ...slugs(seed.cases).map((slug) => `/cases/${slug}`),
    ...slugs(seed.insights).map((slug) => `/insights/${slug}`),
  ];
}

async function waitForServer() {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${origin}/cases`, { redirect: "manual" });
      if (response.ok) return;
    } catch {
      // The preview is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`preview did not become ready at ${origin}`);
}

async function warm(path) {
  const started = Date.now();
  const response = await fetch(`${origin}${path}`, { redirect: "manual" });
  const ms = Date.now() - started;
  if (!response.ok) {
    throw new Error(`${path} returned ${response.status}`);
  }
  return ms;
}

await waitForServer();
const paths = await routeList();
const started = Date.now();
for (const path of paths) {
  const ms = await warm(path);
  console.log(`warm ${path} ${ms}ms`);
}
console.log(`warmed ${paths.length} routes in ${Date.now() - started}ms`);
