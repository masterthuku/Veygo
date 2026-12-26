import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";

import { getEnv } from "@/lib/env";
import { PrismaClient } from "./generated/prisma/client";

const globalForDb = globalThis as unknown as { db?: PrismaClient };

function createClient() {
  const adapter = new PrismaPg({ connectionString: getEnv().DATABASE_URL });
  return new PrismaClient({ adapter });
}

// One client per server instance, reused across requests and hot reloads.
export function getDb() {
  globalForDb.db ??= createClient();
  return globalForDb.db;
}
