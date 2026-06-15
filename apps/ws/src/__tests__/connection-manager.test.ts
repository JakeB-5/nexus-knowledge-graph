import { describe, it, expect, vi } from "vitest";
import type { WebSocket } from "ws";
import type { PresenceInfo } from "@nexus/shared";
import { ConnectionManager } from "../connection-manager.js";

function fakeWs(readyState = 1) {
  const send = vi.fn();
  return { ws: { readyState, send } as unknown as WebSocket, send };
}

describe("ConnectionManager", () => {
  it("adds and retrieves a connection, tracking the count", () => {
    const cm = new ConnectionManager();
    const id = cm.add(fakeWs().ws, "tok");
    expect(cm.connectionCount).toBe(1);
    expect(cm.get(id)?.token).toBe("tok");
  });

  it("removes a connection and cleans up the user index", () => {
    const cm = new ConnectionManager();
    const id = cm.add(fakeWs().ws, "tok");
    cm.setUserId(id, "user1");
    cm.remove(id);
    expect(cm.connectionCount).toBe(0);
    expect(cm.get(id)).toBeUndefined();
  });

  it("returns presence filtered by node id", () => {
    const cm = new ConnectionManager();
    const a = cm.add(fakeWs().ws, "t1");
    const b = cm.add(fakeWs().ws, "t2");
    cm.updatePresence(a, { nodeId: "n1" } as unknown as PresenceInfo);
    cm.updatePresence(b, { nodeId: "n2" } as unknown as PresenceInfo);
    const presence = cm.getPresenceForNode("n1");
    expect(presence).toHaveLength(1);
    expect(presence[0]!.nodeId).toBe("n1");
  });

  it("broadcasts to open sockets except the excluded one", () => {
    const cm = new ConnectionManager();
    const a = fakeWs();
    const b = fakeWs();
    const idA = cm.add(a.ws, "t1");
    cm.add(b.ws, "t2");
    cm.broadcast({ hello: true }, idA);
    expect(a.send).not.toHaveBeenCalled();
    expect(b.send).toHaveBeenCalledTimes(1);
  });
});
