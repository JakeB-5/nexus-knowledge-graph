import { describe, it, expect } from "vitest";
import { typeDefs, resolvers, createLoaders, createContext } from "../index.js";
import { nodes, edges } from "@nexus/db";

// Smoke test: public exports load and the resolver map has a Query root.
describe("graphql package exports", () => {
  it("exposes schema typeDefs and a resolver map with a Query root", () => {
    expect(typeDefs).toBeDefined();
    expect(resolvers).toBeDefined();
    expect(resolvers.Query).toBeDefined();
  });

  it("exposes loader and context factory helpers", () => {
    expect(typeof createLoaders).toBe("function");
    expect(typeof createContext).toBe("function");
  });
});

// Resolver-level coverage: exercises buildGraph + communityDetection through the
// communities resolver against a stubbed context (no DB required).
describe("graphQueryResolvers.communities", () => {
  it("builds the graph and returns communities partitioning all nodes", async () => {
    const nodeRows = [
      { id: "A", type: "concept", metadata: {} },
      { id: "B", type: "concept", metadata: {} },
    ];
    const edgeRows = [
      { id: "e1", sourceId: "A", targetId: "B", type: "link", weight: 1 },
    ];
    const ctx = {
      db: {
        select: () => ({
          from: (table: unknown) =>
            Promise.resolve(table === nodes ? nodeRows : table === edges ? edgeRows : []),
        }),
      },
      loaders: {
        nodeLoader: { load: async (id: string) => ({ id, type: "concept" }) },
      },
    };

    const communities = (resolvers.Query as Record<string, any>)["communities"];
    const result = await communities(undefined, {}, ctx);

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThanOrEqual(1);
    // Label propagation assigns every node to exactly one community, so the
    // community sizes must sum to the total node count.
    const totalMembers = result.reduce((sum: number, c: { size: number }) => sum + c.size, 0);
    expect(totalMembers).toBe(2);
  });
});
