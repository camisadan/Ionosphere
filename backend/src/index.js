import Fastify from "fastify";
import jwt from "@fastify/jwt";
import cookie from "@fastify/cookie";
import { criticalln } from "#utils/logger";
import routes from "#routes";
import { getEnv } from "./config";

const app = Fastify({
  logger: true,
  trustProxy: true,
});

Fastify.register(jwt, {
  secret: getEnv("JWT_SECRET", "INvaLiDjWtInpuT!.LetSUseAdefAulT."),
  cookie: {
    cookieName: "access_token",
    signed: false,
  },
});
await Fastify.register(cookie);

// register routes
app.register(routes, { prefix: "/api" });

const start = async () => {
  if (getEnv("JWT_SECRET") == null) {
    warnln(
      "JWT_SECRET is unset in .env! Login secrets are unsecure when using default JWT secret.",
    );
  }

  try {
    await app.listen({
      port: 3000,
      host: "0.0.0.0",
    });
  } catch (err) {
    app.log.error(err);
    criticalln(`Fastify encountered error and needs to quit! ${err}`);
    process.exit(1);
  }
};

start();
