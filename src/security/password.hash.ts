import bcrypt from "bcryptjs";

export class PasswordHasher {
  private readonly salt: number = 10;

  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(this.salt);
    return await bcrypt.hash(password, salt);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }
}
