import { config } from "dotenv";

// Scripts run outside Next.js, so load .env.local ourselves.
// Variables already set in the environment (e.g. on Vercel) win.
config({ path: ".env.local" });

export function databaseUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL is not set. Copy .env.example to .env.local and fill it in.");
    process.exit(1);
  }
  return url;
}
