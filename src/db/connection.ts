import "dotenv/config";

import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";

import * as schema from "./schema.js";

// Ensure the database connection string exists
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not defined");
}

// Create the PostgreSQL client
export const client = postgres(connectionString);

// Initialize Drizzle ORM
export const db = drizzle({
  client,
  schema,
});