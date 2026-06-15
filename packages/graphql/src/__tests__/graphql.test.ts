import { describe, it, expect } from "vitest";
import { typeDefs, resolvers, createLoaders, createContext } from "../index.js";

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
