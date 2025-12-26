import { describe, it, expect, beforeEach } from "vitest";
import { MemoryStorage } from "../storage/memoryStorage";
import { addHousehold, listHouseholds } from "../index";

describe("Household Core API", () => {
  let storage: MemoryStorage;

  beforeEach(() => {
    storage = new MemoryStorage();
  });

  it("adds a household", async () => {
    const h = await addHousehold(storage, {
      houseLabel: "No. 01",
      status: "menetap",
    });

    expect(h.householdId).toBeDefined();
    expect(h.houseLabel).toBe("No. 01");
  });

  it("lists households", async () => {
    await addHousehold(storage, { houseLabel: "A", status: "menetap" });
    await addHousehold(storage, { houseLabel: "B", status: "kontrak" });

    const all = await listHouseholds(storage);
    expect(all.length).toBe(2);
  });
});
