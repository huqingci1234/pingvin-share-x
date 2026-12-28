#!/usr/bin/env node

// Neon was provisioned from the checked-in initial migration before the first
// Render boot. If the complete schema exists but Prisma's bookkeeping table
// does not, baseline that exact migration so migrate deploy does not recreate
// already-existing tables. Empty databases are left untouched.
const { PrismaClient } = require("@prisma/client");
const { createHash, randomUUID } = require("node:crypto");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const migrationName = "20261228000000_init";
const expectedTables = [
  "AdminNoticeDismissal",
  "Config",
  "File",
  "LoginToken",
  "OAuthUser",
  "RefreshToken",
  "ResetPasswordToken",
  "ReverseShare",
  "Share",
  "ShareRecipient",
  "ShareSecurity",
  "ShareUserRecipient",
  "User",
];

async function main() {
  const prisma = new PrismaClient();
  try {
    const [state] = await prisma.$queryRaw`
      SELECT
        to_regclass('public."_prisma_migrations"') IS NOT NULL AS has_migrations,
        to_regclass('public."User"') IS NOT NULL AS has_user_table
    `;

    if (state.has_migrations) {
      const history = await prisma.$queryRaw`
        SELECT migration_name, finished_at
        FROM "_prisma_migrations"
      `;
      if (history.some((row) => row.migration_name === migrationName && row.finished_at)) {
        console.log("Initial PostgreSQL migration is already recorded.");
        return;
      }
      if (history.length > 0) {
        throw new Error(
          "Prisma migration history exists but the initial migration is not recorded; refusing to guess the database state.",
        );
      }
    }

    if (!state.has_user_table) {
      console.log("No existing application schema detected; Prisma will migrate the empty database.");
      return;
    }

    const rows = await prisma.$queryRaw`
      SELECT tablename
      FROM pg_catalog.pg_tables
      WHERE schemaname = 'public'
        AND tablename = ANY(${expectedTables})
    `;
    const found = new Set(rows.map((row) => row.tablename));
    const missing = expectedTables.filter((table) => !found.has(table));
    if (missing.length > 0) {
      throw new Error(
        `Refusing to baseline a partial schema. Missing tables: ${missing.join(", ")}`,
      );
    }

    const migrationPath = join(
      __dirname,
      "..",
      "prisma-postgres",
      "migrations",
      migrationName,
      "migration.sql",
    );
    const migrationSql = readFileSync(migrationPath, "utf8");
    const checksum = createHash("sha256").update(migrationSql).digest("hex");

    await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
        "id" VARCHAR(36) NOT NULL,
        "checksum" VARCHAR(64) NOT NULL,
        "finished_at" TIMESTAMPTZ,
        "migration_name" VARCHAR(255) NOT NULL,
        "logs" TEXT,
        "rolled_back_at" TIMESTAMPTZ,
        "started_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "applied_steps_count" INTEGER NOT NULL DEFAULT 0,
        CONSTRAINT "_prisma_migrations_pkey" PRIMARY KEY ("id")
      )
    `);

    await prisma.$executeRaw`
      INSERT INTO "_prisma_migrations"
        ("id", "checksum", "finished_at", "migration_name", "started_at", "applied_steps_count")
      VALUES
        (${randomUUID()}, ${checksum}, NOW(), ${migrationName}, NOW(), 1)
    `;
    console.log(`Baselined existing PostgreSQL schema at migration ${migrationName}.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("PostgreSQL migration baseline check failed:", error);
  process.exit(1);
});
