import { println } from "#utils/logger.js";
import db from "./database.js";

const initializeSchema = async () => {
  await db.query(`
        -- gateways
        CREATE TABLE IF NOT EXISTS gateways (
            id TEXT PRIMARY KEY NOT NULL,
            name TEXT NOT NULL,
            comment TEXT DEFAULT NULL,
            redirect TEXT NOT NULL,
            created_at BIGINT NOT NULL,
            last_edited BIGINT DEFAULT NULL,

            capture_ip BOOLEAN DEFAULT FALSE,
            capture_location BOOLEAN DEFAULT FALSE,
            capture_user_agent BOOLEAN DEFAULT FALSE,

            alert_on_scan BOOLEAN DEFAULT FALSE,
            alert_url TEXT DEFAULT NULL,
            alert_method TEXT NOT NULL DEFAULT 'POST'
                CHECK (alert_method IN (
                    'GET',
                    'POST',
                    'PUT',
                    'PATCH',
                    'DELETE'
                )),

            is_active BOOLEAN DEFAULT FALSE,
            scan_count INTEGER DEFAULT 0
        );

        -- account tokens
        CREATE TABLE IF NOT EXISTS tokens (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            token TEXT NOT NULL,
            ip TEXT NOT NULL,
            username TEXT NOT NULL
        );
    `);

  const result = await db.query(`
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'public';
    `);

  println("Registered database tables:", result.rows);
};

export default initializeSchema;
