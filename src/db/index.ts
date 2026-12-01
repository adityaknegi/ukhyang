import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

function createDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and fill it in.",
    );
  }
  // prepare: false keeps this compatible with Neon's pooled connection string.
  const client = postgres(url, { max: 5, prepare: false });
  return drizzle({ client, schema });
}

type Db = ReturnType<typeof createDb>;

// Reuse one connection pool across hot reloads in development.
const globalForDb = globalThis as unknown as { ukhyangDb?: Db };

function getDb(): Db {
  if (!globalForDb.ukhyangDb) globalForDb.ukhyangDb = createDb();
  return globalForDb.ukhyangDb;
}

// Connect on first use, so importing this file never fails at build time.
export const db = new Proxy({} as Db, {
  get: (_target, prop) => Reflect.get(getDb(), prop),
});

export { schema };
