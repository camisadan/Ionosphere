import { getEnv } from "#server/config";
import { saveToken } from "#server/database/queries/tokens";
import { criticalln } from "#server/utils/logger";
let jwtExpiry = null;

export default async function auth(fastify) {
  fastify.route({
    url: "/login",
    method: "POST",
    handler: async function (request, reply) {
      const body = request.body;

      if (!body.username || !body.password) {
        return reply.code(400).send({
          success: false,
          message: "Username and password are required",
        });
      }

      if (jwtExpiry == null) {
        jwtExpiry = getEnv("JWT_TOKEN_EXPIRY", "1h");
      }

      const { username, password } = body;
      const adminPassword = getEnv("ADMIN_PASSWORD");

      if (adminPassword == null) {
        criticalln(
          'Key inside .env named "ADMIN_PASSWORD" missing! Update the .env then restart the server.',
        );

        return reply.code(500).send({
          success: false,
          message:
            "Misconfigured administrator credentials. Check the server logs.",
        });
      }

      if (username == "admin" && password == adminPassword) {
        const token = await reply.jwtSign(
          {
            username: body.username,
          },
          {
            expiresIn: "jwtExpiry",
          },
        );

        saveToken({ username: "admin", token, ip: request.ip });

        return reply.send({
          success: true,
          token,
        });
      } else {
        return reply.code(401).send({
          success: false,
          message: "Incorrect username or password",
        });
      }
    },
  });
}
