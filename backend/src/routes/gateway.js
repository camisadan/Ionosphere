import { getPublicGatewayDetails } from "#server/database/queries/gateway";
import { debugln } from "#server/utils/logger";

const gatewayNotFoundMessage =
  "Gateway not found. This could mean the resource was moved, deleted, or the name is not spelt correctly.";

export default async function gateway(fastify) {
  // get gateway info (no authentication). also marks as a visit
  fastify.get("/:name?", async (request, reply) => {
    const { name } = request.params;

    if (name == null) {
      debugln(`Request does not include "name" parameter`);
      return reply.code(404).send({
        success: false,
        message: gatewayNotFoundMessage,
      });
    }

    let gatewayId = getGatewayIdFromName(name);

    if (gatewayId == null) {
      debugln(`Gateway not found by name "${name}".`);
      return reply.code(404).send({
        success: false,
        message: gatewayNotFoundMessage,
      });
    }

    let gatewayDetails = getPublicGatewayDetails(gatewayId);

    return reply.send({ success: true, result: gatewayDetails });
  });
}
