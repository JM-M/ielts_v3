import { config } from "dotenv";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

config({ path: ".env.local" });

const oldClient = postgres(process.env.OLD_DATABASE_URL!);
export const oldDb = drizzle({ client: oldClient });
export { oldClient as oldSql };
