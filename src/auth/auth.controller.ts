import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { loginSchema } from "./schemas/login.schema.js";
import { CreateAuthService } from "./factories/auth.service.factory.js";
import { InvalidCredentialsError } from "./errors/auth.errors.js";

export function CreateAuthController(fastify: FastifyInstance) {
  const authService = CreateAuthService(fastify);

  return {
    async login(request: FastifyRequest, reply: FastifyReply) {
      const result = loginSchema.safeParse(request.body);

      if (!result.success) {
        return reply.status(400).send({
          message: "Invalid request data",
          errors: z.treeifyError(result.error),
        });
      }

      try {
        const tokens = await authService.login(result.data);
        return reply.status(200).send(tokens);
      } catch (error) {
        if (error instanceof InvalidCredentialsError) {
          return reply.status(401).send({
            message: "Invalid credentials",
          });
        }

        throw error;
      }
    },
  };
}
