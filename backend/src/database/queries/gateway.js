import { randomString } from "#server/utils/randomGenerators";
import db from "../database";

// details {id? name comment? redirect created_at? capture_ip? capture_location? capture_user_agent? alert_on_scan? alert_url? alert_method? is_active?}
export async function createGateway(details) {
  return db.query(
    `
      INSERT INTO gateways (
        id, name, comment, redirect, created_at, last_edited,
        capture_ip, capture_location, capture_user_agent,
        alert_on_scan, alert_url, alert_method,
        is_active, scan_count
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
    `,
    [
      details.id ??
        randomString(
          8,
          details.name +
            details.redirect +
            toString(Math.floor(Date.now() / 1000)),
        ),
      details.name,
      details.comment ?? null,
      details.redirect,
      details.created_at ?? Math.floor(Date.now() / 1000),
      null,
      details.capture_ip ?? false,
      details.capture_location ?? false,
      details.capture_user_agent ?? false,
      details.alert_on_scan ?? false,
      details.alert_url ?? null,
      details.alert_method ?? "POST",
      details.is_active ?? false,
      0,
    ],
  );
}

export async function getGatewayIdFromName(gatewayName) {
  const result = await db.query(
    `
      SELECT id FROM gateways
      WHERE name = $1
    `,
    [gatewayName],
  );

  return result.rows[0] ?? null;
}

export async function getPublicGatewayDetails(
  gatewayId,
  includeDeleted = false,
) {
  const result = await db.query(
    `
      SELECT name, redirect FROM gateways
      WHERE id = $1
      ${includeDeleted ? "" : "AND deleted = FALSE"}
    `,
    [gatewayId],
  );

  return result.rows[0] ?? null;
}

export async function getAllGatewayDetails(gatewayId, includeDeleted = false) {
  const result = await db.query(
    `
      SELECT * FROM gateways
      WHERE id = $1
      ${includeDeleted ? "" : "AND deleted = FALSE"}
    `,
    [gatewayId],
  );

  return result.rows[0] ?? null;
}

export async function softDeleteGateway(gatewayId) {
  return await db.query(
    `UPDATE gateways SET deleted = TRUE, is_active = FALSE WHERE id = $1`,
    [gatewayId],
  );
}

export async function recoverSoftDeletedGateway(gatewayId) {
  return await db.query(`UPDATE gateways SET deleted = FALSE WHERE id = $1`, [
    gatewayId,
  ]);
}

export async function hardDeleteGateway(gatewayId) {
  return await db.query(`DELETE FROM gateways WHERE id = $1`, [gatewayId]);
}
