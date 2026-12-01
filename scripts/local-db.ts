// Runs a real Postgres on your machine for development: npm run db:local
// Data lives in ./.local-db. Stop with Ctrl+C.
import { existsSync } from "node:fs";
import EmbeddedPostgres from "embedded-postgres";

const DIR = "./.local-db";
const PORT = 54329;
const DATABASE = "ukhyang";

async function main() {
  const firstRun = !existsSync(`${DIR}/PG_VERSION`);
  const pg = new EmbeddedPostgres({
    databaseDir: DIR,
    user: "postgres",
    password: "postgres",
    port: PORT,
    persistent: true,
    onLog: () => {},
    onError: (message) => console.error(message),
  });

  if (firstRun) await pg.initialise();
  await pg.start();
  if (firstRun) await pg.createDatabase(DATABASE);

  console.log(`Local Postgres is running.`);
  console.log(`DATABASE_URL=postgres://postgres:postgres@localhost:${PORT}/${DATABASE}`);
  console.log("Press Ctrl+C to stop.");

  const stop = async () => {
    await pg.stop();
    process.exit(0);
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
