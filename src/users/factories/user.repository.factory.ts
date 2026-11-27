import { db } from "../../db/index.js";
import { UserRepository } from "../user.repository.js";

export function CreateUserRepository(): UserRepository {
  const UserRepositoryInstance = new UserRepository(db);
  return UserRepositoryInstance;
}
