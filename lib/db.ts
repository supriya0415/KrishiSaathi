import { drizzle } from "drizzle-orm/vercel-postgres";
import { sql, createClient, createPool } from "@vercel/postgres";
import * as schema from "@/drizzle/schema";

const connectionString = 
  (process.env.NEON_DATABASE_CONNECTION_STRING_POOLER ??
  process.env.POSTGRES_URL ??
  process.env.POSTGRES_URL_NON_POOLING ??
  process.env.DATABASE_URL) as string | undefined;

const isPooledConnectionString = (value: string) => value.includes("-pooler.");
const isValidConnectionString = (value?: string) => 
  value && 
  value.startsWith("postgres://") && 
  !value.includes("your_");

const client = (() => {
  if (!connectionString || !isValidConnectionString(connectionString)) {
    console.warn("⚠️ Database connection string not configured. Using fallback. Database operations will not work until you set POSTGRES_URL in .env.local");
    return sql;
  }

  if (isPooledConnectionString(connectionString)) {
    return createPool({ connectionString });
  }

  return createClient({ connectionString });
})();

export const db = drizzle(client, { schema });
