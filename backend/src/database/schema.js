import { println } from "#utils/logger.js";
import db from "./database.js";

const initializeSchema = async () => {
  await db.query(`
        -- gateways
        CREATE TABLE IF NOT EXISTS gateways (
            id TEXT PRIMARY KEY,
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
            scan_count INTEGER DEFAULT 0,
            deleted BOOLEAN NOT NULL DEFAULT FALSE
        );

        -- gateway visits
        CREATE TABLE IF NOT EXISTS visits (
            id TEXT PRIMARY KEY,
            gateway_name TEXT NOT NULL,
            ip_address TEXT DEFAULT NULL,
            location TEXT DEFAULT NULL,
            user_agent TEXT DEFAULT NULL,
        )
    `);

  const result = await db.query(`
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'public';
    `);

  println("Registered database tables:", result.rows);
};

export default initializeSchema;
