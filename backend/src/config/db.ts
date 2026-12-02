import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const connectionString = new URL(process.env.DATABASE_URL!);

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
