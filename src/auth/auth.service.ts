import { UserRepository } from "../users/user.repository.js";
import { PasswordHasher } from "../security/password.hash.js";
import { TokenService } from "../security/token.service.js";
import { RefreshTokenRepository } from "../refresh-tokens/refresh.token.repository.js";
import { env } from "../env/env.js";
import { InvalidCredentialsError } from "./errors/auth.errors.js";

type LoginInput = {
  email: string;
  password: string;
};

export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokenService: TokenService,
    private readonly refreshTokenRepository: RefreshTokenRepository,
  ) {}

  async login(input: LoginInput) {
    const user = await this.userRepository.findByEmail(
      input.email.trim().toLowerCase(),
    );

    if (!user || !user.isActive) {
      throw new InvalidCredentialsError();
    }

    const passwordIsValid = await this.passwordHasher.comparePassword(
      input.password,
      user.passwordHash,
    );

    if (!passwordIsValid) {
      throw new InvalidCredentialsError();
    }

    const accessToken = this.tokenService.generateAccessToken({
      sub: user.id,
      role: user.role,
    });

    const refreshToken = this.tokenService.generateRefreshToken();

    const refreshTokenHash = this.tokenService.hashRefreshToken(refreshToken);

    const expiresAt = new Date(
      Date.now() + env.REFRESH_TOKEN_EXPIRES_IN_DAYS * 24 * 60 * 60 * 1000,
    );

    await this.refreshTokenRepository.create({
      userId: user.id,
      tokenHash: refreshTokenHash,
      expiresAt,
    });

    return {
      accessToken,
      refreshToken,
    };
  }
}
