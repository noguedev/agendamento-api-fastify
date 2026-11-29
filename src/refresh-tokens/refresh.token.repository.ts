import { eq } from "drizzle-orm";
import { refreshTokens } from "../db/schema.js";
import type { Database } from "../db/database.types.js";

export class RefreshTokenRepository {
  constructor(private readonly db: Database) {}

  async create(data: { userId: string; tokenHash: string; expiresAt: Date }) {
    const [refreshToken] = await this.db
      .insert(refreshTokens)
      .values(data)
      .returning();

    return refreshToken;
  }

  async findByTokenHash(tokenHash: string) {
    const [refreshToken] = await this.db
      .select()
      .from(refreshTokens)
      .where(eq(refreshTokens.tokenHash, tokenHash))
      .limit(1);

    return refreshToken ?? null;
  }
}
