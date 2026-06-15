import { describe, it, expect } from "vitest";
import { nodeCommands } from "../commands/nodes.js";

// Smoke test: command builders load without side effects and register subcommands.
describe("cli command builders", () => {
  it("exposes the 'nodes' command with registered subcommands", () => {
    expect(nodeCommands.name()).toBe("nodes");
    expect(nodeCommands.commands.length).toBeGreaterThan(0);
  });
});
