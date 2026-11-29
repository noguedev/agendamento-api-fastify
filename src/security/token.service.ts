import type { FastifyInstance } from "fastify";
import { env } from "../env/env.js";
import { createHash, randomBytes } from "node:crypto";

type AccessTokenPayload = {
  sub: string;
  role: "ADMINISTRATOR" | "EMPLOYEE";
};

export class TokenService {
  constructor(private readonly fastify: FastifyInstance) {}

  generateAccessToken(payload: AccessTokenPayload): string {
    return this.fastify.jwt.sign(payload, {
      expiresIn: env.JWT_EXPIRES_IN,
    });
  }

  generateRefreshToken(): string {
    return randomBytes(64).toString("hex");
  }

  hashRefreshToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
}
