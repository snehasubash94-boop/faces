import "server-only";
import { createClient } from "@libsql/client";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

const isConfigured = 
  url && 
  authToken && 
  !url.includes("your-db-name") && 
  !authToken.includes("your-auth-token");

export const db = isConfigured ? createClient({ url, authToken }) : null;

export function isDbConfigured() {
  return !!db;
}
