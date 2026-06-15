export { db, createDb } from "./client.js";
export * from "./schema/index.js";
export * from "./queries/index.js";
// Re-export commonly used drizzle-orm operators for consumers that depend on @nexus/db
export { eq, and, or, inArray, sql, desc, asc, ne, gt, gte, lt, lte } from "drizzle-orm";
