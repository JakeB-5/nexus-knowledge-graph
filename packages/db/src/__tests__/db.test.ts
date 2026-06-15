import { describe, it, expect } from "vitest";
import { nodes, edges, users, createDb } from "../index.js";

// Smoke test: the package's public surface (drizzle schema + db factory) loads
// without requiring a live database connection.
describe("@nexus/db exports", () => {
  it("exposes the drizzle schema tables", () => {
    expect(nodes).toBeDefined();
    expect(edges).toBeDefined();
    expect(users).toBeDefined();
  });

  it("exposes a createDb factory function", () => {
    expect(typeof createDb).toBe("function");
  });
});
