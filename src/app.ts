import Fastify from "fastify";
import { env } from "./env/env.js";
import jwt from "@fastify/jwt"

export const app = Fastify({
  logger: env.NODE_ENV === "DEVELOPMENT" ? true : false,
});

await app.register(jwt, {
  secret: env.JWT_SECRET
})
