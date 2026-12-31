import db from "../database";

// details {username, token, ip}
export async function saveToken(details) {
  return db.query(
    `
      INSERT INTO tokens (username, token, ip)
      VALUES ($1, $2, $3)
    `,
    [details.username, details.token, details.ip],
  );
}

export async function getUserFromToken(tokenValue) {
  const result = await db.query(
    `SELECT username FROM tokens WHERE token = $1`,
    [tokenValue],
  );

  return result.rows[0]?.username;
}

export async function getTokenFromUser(username) {
  const result = await db.query(
    `SELECT token FROM tokens WHERE username = $1`,
    [username],
  );

  return result.rows[0]?.token;
}

// delete specific token "tokenValue", or delete all tokens associated with a user "username", or delete everyone's tokens "deleteAll"
export async function deleteToken(tokenValue, username, deleteAll) {
  if (deleteAll) {
    if (username) {
      return db.query(`DELETE FROM tokens WHERE username = $1`, [username]);
    }

    return db.query(`DELETE FROM tokens`);
  }

  return db.query(`DELETE FROM tokens WHERE token = $1`, [tokenValue]);
}
