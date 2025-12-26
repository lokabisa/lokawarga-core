// packages/storage-idb/__test__/storage.test.ts
import "fake-indexeddb/auto";
import { describe, it, expect } from "vitest";
import { IndexedDbStorage } from "../src";

describe("IndexedDbStorage", () => {
  it("set/get/list/delete", async () => {
    const s = new IndexedDbStorage();
    await s.set("k:1", { a: 1 });
    expect(await s.get("k:1")).toEqual({ a: 1 });
    expect((await s.list("k:")).length).toBe(1);
    await s.delete("k:1");
    expect(await s.get("k:1")).toBeNull();
  });
});
