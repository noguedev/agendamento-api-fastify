import z from "zod";
import "dotenv/config";

const envSchema = z.object({
  PORT: z.coerce.number().default(3333),
  DATABASE_URL: z.string("A DATABASE_URL need to be a valid URL"), 
  NODE_ENV: z.enum(["DEVELOPMENT", "PRODUCTION"]).default("DEVELOPMENT"),

  OWNER_NAME: z.string("Owner need a name"),
  OWNER_EMAIL: z.email("Entry a valid email"),
  OWNER_PASSWORD: z.string("Entry a valid password").min(8),

  JWT_SECRET: z.string("Use a valid jwt secret"),
  JWT_EXPIRES_IN: z.string('Use a valid value like "15min"'),
  REFRESH_TOKEN_EXPIRES_IN_DAYS: z.coerce.number("Entry a valid number"),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    const formattedErrors = _env.error.format();

  console.error(JSON.stringify(formattedErrors, null, 2));

  throw new Error(
    "Please, check your env variables.",
  );
}

export const env = _env.data;
