import { mkdirSync } from "node:fs";
import path from "node:path";
import type { NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export type AppDatabase = NeonHttpDatabase<typeof schema>;

type DatabaseGlobal = typeof globalThis & {
  __dapur25Db?: Promise<AppDatabase>;
};

const globalForDb = globalThis as DatabaseGlobal;

function databaseUrl() {
  return process.env.DATABASE_URL?.trim();
}

export function usingLocalDatabase() {
  return !databaseUrl();
}

async function createNeonDatabase(url: string): Promise<AppDatabase> {
  const [{ neon }, { drizzle }] = await Promise.all([
    import("@neondatabase/serverless"),
    import("drizzle-orm/neon-http"),
  ]);

  return drizzle(neon(url), { schema }) as unknown as AppDatabase;
}

async function createLocalDatabase(): Promise<AppDatabase> {
  const [{ PGlite }, { drizzle }, { migrate }, { seedDatabase }] =
    await Promise.all([
      import("@electric-sql/pglite"),
      import("drizzle-orm/pglite"),
      import("drizzle-orm/pglite/migrator"),
      import("./seed-database"),
    ]);

  const dataDir = path.join(
    /* turbopackIgnore: true */ process.cwd(),
    process.env.PGLITE_DATA_DIR ?? ".data/pglite",
  );
  mkdirSync(dataDir, { recursive: true });

  const client = new PGlite(dataDir);
  const localDb = drizzle(client, { schema });

  await migrate(localDb, {
    migrationsFolder: path.join(process.cwd(), "drizzle"),
  });

  const db = localDb as unknown as AppDatabase;
  await seedDatabase(db);

  return db;
}

export async function getDb(): Promise<AppDatabase> {
  if (globalForDb.__dapur25Db) {
    return globalForDb.__dapur25Db;
  }

  const url = databaseUrl();

  if (!url && process.env.NODE_ENV === "production") {
    throw new Error(
      "DATABASE_URL belum diatur. Hubungkan aplikasi ke Neon sebelum deploy produksi.",
    );
  }

  globalForDb.__dapur25Db = url
    ? createNeonDatabase(url)
    : createLocalDatabase();

  try {
    return await globalForDb.__dapur25Db;
  } catch (error) {
    globalForDb.__dapur25Db = undefined;
    throw error;
  }
}
