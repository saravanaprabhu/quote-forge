// server/index.ts
import 'dotenv/config'; // This loads the .env file immediately

// All subsequent imports and code now have access to process.env variables

import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
const { Pool } = pkg;
import * as schema from "@shared/schema";

// This check will now succeed because DATABASE_URL has been loaded from the .env file
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set. Did you forget to provision a database?");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, { schema });

// ... rest of your server code (e.g., Express setup, start listening)