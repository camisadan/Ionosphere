import pg from "pg";
import { errorln } from "#utils/logger";
import { getEnv } from "#server/config";
import { criticalln } from "#utils/logger";

const { Pool } = pg;

const databaseUrl = getEnv("DATABASE_URL");

if (databaseUrl == null || databaseUrl == "") {
  criticalln("No PostgreSQL database url provided inside .env!");
  criticalln("Server stopped");
  process.exit(1);
}

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

db.on("error", (err) => {
  errorln("Unexpected PostgreSQL pool error:", err);
});

export default db;
