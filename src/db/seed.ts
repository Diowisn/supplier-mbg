import { loadEnvConfig } from "@next/env";
import { getDb } from "./index";
import { seedDatabase } from "./seed-database";

loadEnvConfig(process.cwd());

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error(
      "DATABASE_URL belum diatur. Seed data lokal otomatis berjalan saat `npm run dev`.",
    );
    process.exit(1);
  }

  const db = await getDb();
  await seedDatabase(db);
  console.log("Seed selesai. Katalog Dapur 25 siap digunakan.");
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
