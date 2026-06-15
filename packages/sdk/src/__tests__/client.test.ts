import { describe, it, expect } from "vitest";
import { NexusClient } from "../index.js";

// Smoke test: the client constructs without a network call and exposes its API.
describe("NexusClient", () => {
  const methods = [
    "createNode", "getNode", "updateNode", "deleteNode", "listNodes",
    "createEdge", "deleteEdge", "getNodeEdges", "listEdges",
    "traverse", "shortestPath", "search", "login", "register", "setAccessToken",
  ];

  it("constructs and exposes the documented methods", () => {
    const client = new NexusClient({ baseUrl: "https://api.example.com/" });
    for (const m of methods) {
      expect(typeof (client as unknown as Record<string, unknown>)[m]).toBe("function");
    }
  });

  it("accepts auth options without throwing", () => {
    expect(
      () => new NexusClient({ baseUrl: "https://api.example.com", apiKey: "k", accessToken: "t" }),
    ).not.toThrow();
  });
});
