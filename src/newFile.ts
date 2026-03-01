import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "../node_modules/zod/v4/classic/external.cjs";
import { app } from "./index.js";

app.withTypeProvider<ZodTypeProvider>().route({
  method: "GET",
  url: "/",
  // Define your schema
  schema: {
    description: "Hello world",
    tags: ["Hello world"],
    response: {
      200: z.object({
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
