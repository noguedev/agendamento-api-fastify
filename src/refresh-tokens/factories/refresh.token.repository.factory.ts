
import { db } from "../../db/index.js";
import { RefreshTokenRepository } from "../refresh.token.repository.js";

export function CreateRefreshTokenRepository() {
  return new RefreshTokenRepository(db);
}
