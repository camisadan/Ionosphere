import { randomString } from "#server/utils/randomGenerators";
import db from "../database";

// details {id? gateway_name ip_address? location? user_agent?}
export async function newVisit(details) {
  return db.query(
    `
      INSERT INTO visits (
      id, gateway_name, ip_address, location, user_agent
      )
      VALUES ($1, $2, $3, $4, $5)
    `,
    [
      details.id ??
        randomString(
          12,
          details.gateway_name +
            details.ip_address +
            toString(Math.floor(Date.now() / 1000)),
        ),
      details.gateway_name,
      details.ip_address,
      details.location,
      details.user_agent,
    ],
  );
}

export async function countVisitors(gatewayName) {
  const result = await db.query(
    `
      SELECT COUNT(*) FROM visits WHERE gateway_name = $1
    `,
    [gatewayName],
  );

  return Number(result.rows[0].count);
}

// options {visitId? visitorIp? location? gatewayName?}
// and -- if we should use AND or OR when selecting what to delete
export async function deleteVisits(options = {}, and = true) {
  const conditions = [];
  const values = [];

  if (options.visitId) {
    values.push(options.visitId);
    conditions.push(`id = $${values.length}`);
  }

  if (options.visitorIp) {
    values.push(options.visitorIp);
    conditions.push(`ip_address = $${values.length}`);
  }

  if (options.location) {
    values.push(options.location);
    conditions.push(`location = $${values.length}`);
  }

  if (options.gatewayName) {
    values.push(options.gatewayName);
    conditions.push(`gateway_name = $${values.length}`);
  }

  if (conditions.length === 0) {
    throw new Error("At least one deletion option must be provided.");
  }

  return db.query(
    `DELETE FROM visits WHERE ${conditions.join(` ${and ? " AND " : " OR "} `)}`,
    values,
  );
}
