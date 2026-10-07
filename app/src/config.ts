import { z } from "zod";

// 1. Les règles : quelles variables, sous quelle forme
const envSchema = z.object({
  DATABASE_URL: z.url(),
  PORT: z.coerce.number().int().positive().default(3000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace"])
    .default("info"),
});

// 2. Le type TypeScript, déduit des règles
export type Config = z.infer<typeof envSchema>;

// 3. La vérification des vraies valeurs
const result = envSchema.safeParse(process.env);

// 4. Si c'est invalide : message clair, puis arrêt
if (!result.success) {
  console.error("Configuration invalide :\n" + z.prettifyError(result.error));
  process.exit(1);
}

// 5. La config validée, utilisable partout dans l'appli
export const config: Config = result.data;