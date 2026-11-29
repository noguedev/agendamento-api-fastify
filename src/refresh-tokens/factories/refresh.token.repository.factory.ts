
import { db } from "../../db/index.js";
import { RefreshTokenRepository } from "../refresh.token.repository.js";

export function CreateTokenRepository() {
  return new RefreshTokenRepository(db);
}
