import Fastify, { type FastifyRequest } from "fastify";
import type { RequestOptions } from "https";

const fastify = Fastify({
  logger: true,
});

fastify.get("/", (request: FastifyRequest, reply) => {
  console.log(request);
  reply.send({ hello: "world" });
});

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) throw err;
});
