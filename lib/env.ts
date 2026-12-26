import "server-only";
import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.url(),
  CLERK_SECRET_KEY: z.string().startsWith("sk_"),
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().startsWith("pk_"),
  // Required from Phase 5
  PAYSTACK_SECRET_KEY: z.string().startsWith("sk_").optional(),
});

export function getEnv() {
  const result = schema.safeParse(process.env);
  if (!result.success) {
    const names = result.error.issues.map((i) => i.path.join(".")).join(", ");
    throw new Error(`Missing or invalid environment variables: ${names}`);
  }
  return result.data;
}
