// Creates an admin, or resets the password if the email already exists:
//   npm run admin:create -- you@example.com
// You will be asked for the password, or set ADMIN_PASSWORD in the environment.
import { createInterface } from "node:readline/promises";
import bcrypt from "bcryptjs";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { adminUsers } from "../src/db/schema";
import { databaseUrl } from "./env";

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    console.error("Usage: npm run admin:create -- you@example.com");
    process.exit(1);
  }

  let password = process.env.ADMIN_PASSWORD;
  if (!password) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    password = await rl.question("Password (at least 10 characters, shown as you type): ");
    rl.close();
  }
  if (password.length < 10) {
    console.error("Password must be at least 10 characters.");
    process.exit(1);
  }

  const client = postgres(databaseUrl(), { max: 1 });
  const db = drizzle({ client });
  const passwordHash = await bcrypt.hash(password, 12);
  await db
    .insert(adminUsers)
    .values({ email, passwordHash })
    .onConflictDoUpdate({ target: adminUsers.email, set: { passwordHash } });
  await client.end();
  console.log(`Admin ready: ${email}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
