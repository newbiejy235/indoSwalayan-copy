import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const connectionString = new URL(process.env.DATABASE_URL!);
const caBase64 = process.env.DATABASE_CA_CERT_BASE64;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not configured");
}

if (!caBase64) {
  throw new Error("DATABASE_CA_CERT_BASE64 is not configured");
}

const caCertificate = Buffer
  .from(caBase64, "base64")
  .toString("utf8");

// SSL dikonfigurasi secara eksplisit melalui CA certificate
connectionString.searchParams.delete("sslmode");

export const pool = new Pool({
  connectionString: connectionString.toString(),
  ssl: {
    ca: readFileSync(resolve(process.cwd(), "ca.pem"), "utf8"),
    rejectUnauthorized: true,
  },
});

export const db = drizzle({ client: pool });
