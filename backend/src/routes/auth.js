import { getEnv } from "#server/config";
import { criticalln } from "#server/utils/logger";

let jwtExpiry = null;

export default async function auth(fastify) {
  // logging in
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

      const adminPassword = getEnv("ADMIN_PASSWORD");

      if (adminPassword == null) {
        criticalln("ADMIN_PASSWORD missing from .env");

        return reply.code(500).send({
          success: false,
          message: "Server authentication misconfigured.",
        });
      }

      if (body.username !== "admin" || body.password !== adminPassword) {
        return reply.code(401).send({
          success: false,
          message: "Incorrect username or password",
        });
      }

      const token = await reply.jwtSign(
        { username: "admin" },
        { expiresIn: jwtExpiry },
      );

      return reply
        .setCookie("access_token", token, {
          path: "/",
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 60 * 60,
        })
        .send({
          success: true,
          message: "Successfully authenticated",
        });
    },
  });

  // logging out
  fastify.post("/logout", async (request, reply) => {
    return reply
      .clearCookie("access_token", {
        path: "/",
      })
      .send({
        success: true,
        message: "Logged out",
      });
  });
}
