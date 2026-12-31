import pg from "pg";

const { Pool } = pg;

const db = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000
});

db.on("error", (err) => {
    console.error("Unexpected PostgreSQL pool error:", err);
});

export default db;
