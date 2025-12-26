import { describe, it, expect } from "vitest";
import Ajv from "ajv/dist/2020";
import addFormats from "ajv-formats";
import ledgerEntrySchema from "../ledger-entry.schema.json";

describe("Ledger Entry Schema (2020-12)", () => {
  const ajv = new Ajv({ strict: true });
  addFormats(ajv);

  const validate = ajv.compile(ledgerEntrySchema);

  it("accepts valid income entry", () => {
    expect(
      validate({
        entryId: "l1",
        type: "income",
        category: "iuran",
        amount: 50000,
        date: "2025-09-01",
      })
    ).toBe(true);
  });

  it("rejects personal data", () => {
    expect(
      validate({
        entryId: "l1",
        type: "income",
        category: "iuran",
        amount: 50000,
        date: "2025-09-01",
        paidBy: "Andi",
      })
    ).toBe(false);
  });
});
