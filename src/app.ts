import Fastify from "fastify";
import { env } from "./env/env.js";

export const app = Fastify({
  logger: env.NODE_ENV === "DEVELOPMENT" ? true : false,
});
