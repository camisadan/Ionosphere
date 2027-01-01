import auth from "./auth.js";
import gateway from "./gateway.js";

export default async function routes(fastify) {
  fastify.register(auth, { prefix: "/auth" });
  fastify.register(gateway, { prefix: "/gateway" });
}
