// Import the fremework and instntiat it

import "dotenv/config";
import Fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import { z } from "zod";

const app = Fastify({
  logger: true,
});

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.withTypeProvider<ZodTypeProvider>().route({
  method: "GET",
  url: "/",
  schema: {
    description: "Hello world route",
    tags: ["Root"],
    response: {
      200: z.object({
        message: z.string(),
      }),
    },
  },
  handler: async () => {
    return {
      message: "Hello world 🚀",
    };
  },
});

const start = async () => {
  try {
    await app.listen({
      port: Number(process.env.PORT) || 8080,
      host: "0.0.0.0",
    });

    console.log("Server running 🚀");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();

/*import "dotenv/config";
import Fastify from "fastify";
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from "zod";

const app = Fastify({
  logger: true,
});

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

// Declare a rouste
app.get("/", async function handler() {
  return { hello: "world" };
});

app.withTypeProvider<ZodTypeProvider>().route({
  method: 'GET',
  url: '/',
  // Define your schema
  schema: {
    description: "Hello world",
    tags: ["Hello world"],
    response: {
        200. z.object({ 
            message: z.string(),
        }),
    },
  },
  handler: () => {
    return {
        message: "Helo world",
    };
  },
});


//run the server!
try {
  await app.listen({ port: Number(process.env.PORT) || 8080 });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
*/
