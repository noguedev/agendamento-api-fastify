import { TokenService } from "../token.service.js";
import type { FastifyInstance } from "fastify";

export function CreateTokenService(fastify: FastifyInstance) {
  return new TokenService(fastify);
}
