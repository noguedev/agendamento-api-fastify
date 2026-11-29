import { AuthService } from "../auth.service.js";

import { CreateUserRepository } from "../../users/factories/user.repository.factory.js";
import { CreateTokenRepository } from "../../refresh-tokens/factories/refresh.token.repository.factory.js";

import { PasswordHasher } from "../../security/password.hash.js";
import { CreateTokenService } from "../../security/factories/token.service.factory.js";

import type { FastifyInstance } from "fastify";

export function CreateAuthService(fastify: FastifyInstance) {
  const userRepository = CreateUserRepository();
  const refreshTokenRepository = CreateTokenRepository();
  const passwordHasher = new PasswordHasher();
  const tokenService = CreateTokenService(fastify);

  return new AuthService(
    userRepository,
    passwordHasher,
    tokenService,
    refreshTokenRepository,
  );
}
