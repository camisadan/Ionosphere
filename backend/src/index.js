const Fastify = require("fastify");
const { errorln, criticalln } = require("#utils/logger");
const routes = require("#routes");

const app = Fastify({
    logger: true
});

// register routes
app.register(routes, { prefix: "/api" });

const start = async () => {
    try {
        await app.listen({
            port: 3000,
            host: "0.0.0.0"
        });
    } catch (err) {
        app.log.error(err);
        criticalln(`Fastify encountered error and needs to quit! ${err}`);
        process.exit(1);
    }
};

start();
