import { describe, it, expect } from "vitest";
import { collectFee } from "../usecases/collectFee";
import { MemoryStorage } from "../storage";

describe("Fee → Ledger integration", () => {
  it("creates single ledger entry from fee payment", async () => {
    const storage = new MemoryStorage();

    await collectFee(storage, {
      feeId: "f1",
      periodId: "2025-09",
      householdId: "h1",
      amount: 50000,
      paidAt: "2025-09-10",
    });

    const entries = await storage.list("ledger:");
    expect(entries.length).toBe(1);

    const entry = entries[0] as any;
    expect(entry.type).toBe("income");
    expect(entry.amount).toBe(50000);
  });

  it("is idempotent", async () => {
    const storage = new MemoryStorage();

    await collectFee(storage, {
      feeId: "f1",
      periodId: "2025-09",
      householdId: "h1",
      amount: 50000,
      paidAt: "2025-09-10",
    });

    await collectFee(storage, {
      feeId: "f1",
      periodId: "2025-09",
      householdId: "h1",
      amount: 50000,
      paidAt: "2025-09-10",
    });

    const entries = await storage.list("ledger:");
    expect(entries.length).toBe(1);
  });
});
