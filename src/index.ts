// Import the fremework and instntiat it
import "dotenv/config";
import Fastify from "fastify";
const fastify = Fastify({
  logger: true,
});

// Declare a rouste
fastify.get("/", async function handler() {
  return { hello: "world" };
});

//run the server!
try {
  await fastify.listen({ port: Number(process.env.PORT) || 8080 });
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
