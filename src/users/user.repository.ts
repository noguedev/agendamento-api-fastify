import type { Database } from "../db/database.types.js";
import { eq } from "drizzle-orm";
import { users } from "../db/schema.js";
import type { User } from "../db/database.types.js";

export class UserRepository {
  constructor(private readonly db: Database) {}

  async findByEmail(email: string) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    return user ?? null;
  }

  async findById(id: string) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    return user ?? null;
  }

  async create(data: User) {
    const [user] = await this.db.insert(users).values(data).returning();

    return user;
  }
}
