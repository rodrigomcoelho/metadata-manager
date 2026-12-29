import { existsSync } from "node:fs";
import { join } from "node:path";

// Prisma 4 resolved relative SQLite paths from prisma/, Prisma 7 resolves them from the project root
export function databaseUrl(url = process.env.DATABASE_URL) {
  const path = url?.replace(/^file:/, "");
  if (path && !existsSync(path) && existsSync(join("prisma", path))) {
    return `file:${join("prisma", path)}`;
  }
  return url;
}
