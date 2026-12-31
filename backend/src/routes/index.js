import auth from "./auth.js";

export default async function routes(fastify) {
    fastify.register(auth, { prefix: "/auth" });
}
