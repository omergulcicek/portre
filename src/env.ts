import * as z from "zod/mini"

/**
 * Type-safe environment variable schema.
 *
 * Client-exposed variables MUST be prefixed with `VITE_` (Vite inlines these
 * at build time). Server-only variables have no prefix and must never be
 * read via `import.meta.env` on the client.
 *
 * This file reaches the browser, so it uses the small build of Zod.
 */
const serverSchema = z.object({
  NODE_ENV: z._default(z.enum(["development", "production", "test"]), "development")
})

const clientSchema = z.object({
  VITE_APP_URL: z._default(z.url(), "http://localhost:3000"),
  VITE_APP_NAME: z._default(z.string().check(z.minLength(1)), "Portre")
})

function readEnv(key: string): string | undefined {
  if (typeof process !== "undefined" && process.env[key] != null) {
    return process.env[key]
  }
  return (import.meta.env as Record<string, string | undefined>)[key]
}

const serverParsed = serverSchema.safeParse({
  NODE_ENV: readEnv("NODE_ENV")
})

const clientParsed = clientSchema.safeParse({
  VITE_APP_URL: readEnv("VITE_APP_URL"),
  VITE_APP_NAME: readEnv("VITE_APP_NAME")
})

if (!serverParsed.success || !clientParsed.success) {
  console.error(
    "❌ Invalid environment variables:",
    serverParsed.error && z.flattenError(serverParsed.error).fieldErrors,
    clientParsed.error && z.flattenError(clientParsed.error).fieldErrors
  )
  throw new Error("Invalid environment variables. Check src/env.ts")
}

if (
  serverParsed.data.NODE_ENV === "production" &&
  typeof window === "undefined" &&
  !readEnv("VITE_APP_URL")
) {
  console.warn("⚠️ VITE_APP_URL is not set, so the sitemap and social links point to localhost.")
}

export const env = {
  ...serverParsed.data,
  ...clientParsed.data
}
