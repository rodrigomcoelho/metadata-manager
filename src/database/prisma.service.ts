import { Injectable, OnModuleInit } from "@nestjs/common";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import { existsSync } from "node:fs";
import { databaseUrl } from "./database-url";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    // Prisma 7 no longer reads .env by itself
    if (existsSync(".env")) process.loadEnvFile();
    super({
      adapter: new PrismaBetterSqlite3(
        { url: databaseUrl() },
        // keeps DateTime columns written by Prisma 4 readable
        { timestampFormat: "unixepoch-ms" },
      ),
    });
  }

  async onModuleInit() {
    await this.$connect();
  }
}
