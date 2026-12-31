import { getEnv } from "#server/config";
import { saveToken } from "#server/database/queries/tokens";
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

      if (username == "admin" && password == getEnv("ADMIN_PASSWORD")) {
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
