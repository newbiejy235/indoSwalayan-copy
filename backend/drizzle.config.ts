import "dotenv/config";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "drizzle-kit";

const connectionString = new URL(process.env.DATABASE_URL!);

export default defineConfig({
  out: "./drizzle",
  schema: "./src/config/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    host: connectionString.hostname,
    port: Number(connectionString.port),
    user: decodeURIComponent(connectionString.username),
    password: decodeURIComponent(connectionString.password),
    database: connectionString.pathname.slice(1),
    ssl: {
      ca: readFileSync(
        resolve(process.cwd(), process.env.DATABASE_CA || "ca.pem"),
        "utf8",
      ),
      rejectUnauthorized: true,
    },
  },
});
