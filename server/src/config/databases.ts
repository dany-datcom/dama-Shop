
import pg from "pg";
import dotenv from "dotenv";
import type { PoolConfig } from "pg";

dotenv.config();

const { Pool } = pg;

const hasLegacyDatabaseConfig = [
  process.env.DB_HOST,
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
].every(Boolean);

if (!process.env.DATABASE_URL && !hasLegacyDatabaseConfig) {
  throw new Error(
    "Set DATABASE_URL or provide DB_HOST, DB_NAME, DB_USER, and DB_PASSWORD.",
  );
}

const poolConfig: PoolConfig = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL }
  : {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 5432),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    };

export const pool = new Pool(poolConfig);

pool.on("error", (error: Error) => {
  console.error("Unexpected PostgreSQL error:", error);
});
