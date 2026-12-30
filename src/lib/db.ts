import { readdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";
import { MIGRATIONS } from "@/lib/migrations.generated";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
const cache = globalThis as unknown as {
  dbPool?: pg.Pool;
  dbLocal?: Promise<PGlite>;
  dbMigrated?: Promise<void>;
  dbMigrationError?: string;
  dbMigrationRetryAt?: number;
};

// Same key as scripts/migrate.mjs, so build-time and runtime runs never overlap.
const MIGRATION_LOCK = 7272741;
const RETRY_MS = 30_000;

function isBuilding() {
  return process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
}

async function appliedMigrations(db: pg.Pool | pg.PoolClient): Promise<Set<string>> {
  const exists = await db.query<{ found: string | null }>("select to_regclass('schema_migrations')::text as found");
  if (!exists.rows[0]?.found) return new Set();
  const rows = await db.query<{ name: string }>("select name from schema_migrations");
  return new Set(rows.rows.map((row) => row.name));
}

/** Applies migrations the build did not run. Each file and its record commit together. */
async function migrateRuntime(pool: pg.Pool) {
  const done = await appliedMigrations(pool);
  if (MIGRATIONS.every((item) => done.has(item.name))) return;
  const client = await pool.connect();
  try {
    await client.query("begin");
    await client.query("set local lock_timeout = '20s'");
    // Transaction-scoped, so it is safe behind a transaction pooler.
    await client.query("select pg_advisory_xact_lock($1)", [MIGRATION_LOCK]);
    await client.query(
      "create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())",
    );
    const current = await appliedMigrations(client);
    for (const item of MIGRATIONS) {
      if (current.has(item.name)) continue;
      await client.query(item.sql);
      await client.query("insert into schema_migrations (name) values ($1)", [item.name]);
      console.log(`migrate: applied ${item.name} at runtime`);
    }
    await client.query("commit");
  } catch (error) {
    await client.query("rollback").catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}

async function ensureMigrated(pool: pg.Pool) {
  if (isBuilding()) return;
  if (cache.dbMigrationRetryAt && Date.now() >= cache.dbMigrationRetryAt) {
    cache.dbMigrationRetryAt = undefined;
    cache.dbMigrated = undefined;
  }
  cache.dbMigrated ??= migrateRuntime(pool).then(
    () => {
      cache.dbMigrationError = undefined;
    },
    (error: unknown) => {
      // Keep serving stored content and try again shortly.
      cache.dbMigrationError = error instanceof Error ? error.message : "unknown error";
      cache.dbMigrationRetryAt = Date.now() + RETRY_MS;
      console.error(`migrate: runtime migration failed: ${cache.dbMigrationError}`);
    },
  );
  await cache.dbMigrated;
}

export async function migrationStatus() {
  let applied: string[] = [];
  try {
    applied = (await sql<{ name: string }>("select name from schema_migrations order by name")).map((row) => row.name);
  } catch {
    applied = [];
  }
  return {
    latest: applied[applied.length - 1] ?? "",
    pending: MIGRATIONS.map((item) => item.name).filter((name) => !applied.includes(name)),
    error: cache.dbMigrationError ?? "",
  };
}

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  if (databaseUrl !== "") {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    await ensureMigrated(cache.dbPool);
    return (await cache.dbPool.query(text, params)).rows as T[];
  }
  if (published && !isBuilding()) {
    throw new Error("DATABASE_URL is not set: declare the database in cursor-app.json and publish again");
  }
  cache.dbLocal ??= startLocal().catch((error: unknown) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return (await (await cache.dbLocal).query<T>(text, params)).rows;
}

async function startLocal(): Promise<PGlite> {
  const db = new PGlite(process.env.NODE_ENV === "production" ? undefined : ".pglite");
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = new Set(
      (await db.query<{ name: string }>("select name from schema_migrations")).rows.map((r) => r.name),
    );
    const files = (await readdir("migrations").catch(() => [])).filter((f) => f.endsWith(".sql")).sort();
    for (const file of files.filter((f) => !done.has(f))) {
      const migration = await readFile(`migrations/${file}`, "utf8");
      await db.transaction(async (tx) => {
        await tx.exec(migration);
        await tx.query("insert into schema_migrations (name) values ($1)", [file]);
      });
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}
