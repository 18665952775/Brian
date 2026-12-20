import { readFile, writeFile } from "node:fs/promises";

const seed = JSON.parse(await readFile("src/content/seed.json", "utf8"));
const statements = Object.entries(seed).map(([key, value]) => {
  const json = JSON.stringify(value).replaceAll("'", "''");
  return `insert into site_documents (key, value) values ('${key}', '${json}'::jsonb) on conflict (key) do nothing;`;
});
await writeFile("migrations/002_seed.sql", `${statements.join("\n")}\n`);
console.log(`wrote migrations/002_seed.sql (${statements.length} documents)`);
