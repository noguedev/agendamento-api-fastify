import { env } from "../../env/env.js"; 
import { CreateUserRepository } from "../../users/factories/user.repository.factory.js";
import { PasswordHasher } from "../../security/password.hash.js";
import { pool } from "../index.js";

const owner = {
  NAME: env.OWNER_NAME,
  EMAIl: env.OWNER_EMAIL,
  PASSWORD: env.OWNER_PASSWORD,
};

async function seedOwner() {
  const passwordHasher = new PasswordHasher();
  const userRepository = CreateUserRepository();

  const existingOwner = await userRepository.findByEmail(owner.EMAIl);

  if (existingOwner) {
    console.log("Owner already exists. Skipping seed.");
    return;
  }

  const passwordHash = await passwordHasher.hashPassword(owner.PASSWORD);

  // FIXME: fix owner is created as an employee
  await userRepository.create({
    name: owner.NAME,
    email: owner.EMAIl,
    password_hash: passwordHash,
  });

  console.log("Owner created successfully.");
}

seedOwner().catch((error) => {
  console.error("Error creating owner:", error);
  process.exitCode = 1;
}).finally(async () => {
    await pool.end()
})
