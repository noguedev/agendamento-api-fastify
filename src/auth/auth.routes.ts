import type { FastifyInstance } from "fastify";
import { CreateAuthController } from "./auth.controller.js";

export async function authRoutes(fastify: FastifyInstance) {
  const authController = CreateAuthController(fastify);

  fastify.post("/login", async (request, reply) => {
    return authController.login(request, reply);
  });
}
