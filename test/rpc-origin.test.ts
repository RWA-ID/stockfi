import { afterEach, expect, it, vi } from "vitest";
import { makeClient } from "../src/data/chain";

afterEach(() => vi.unstubAllGlobals());

it("names the site to the RPC, so a website-limited key accepts the Worker", async () => {
  const seen: (string | null)[] = [];
  vi.stubGlobal("fetch", async (input: RequestInfo, init?: RequestInit) => {
    seen.push(new Request(input, init).headers.get("origin") ?? new Headers(init?.headers).get("origin"));
    return Response.json({ jsonrpc: "2.0", id: 1, result: "0x1" });
  });
  await makeClient(["https://rpc.example/v1/key"], "https://stockfi.trade").getBlockNumber();
  await makeClient(["https://rpc.example/v1/key"]).getBlockNumber();
  expect(seen).toEqual(["https://stockfi.trade", null]);
});
