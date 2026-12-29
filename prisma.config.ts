import { existsSync } from "node:fs";
import { defineConfig } from "prisma/config";
import { databaseUrl } from "./src/database/database-url";

if (existsSync(".env")) process.loadEnvFile();

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: { url: databaseUrl() },
});
