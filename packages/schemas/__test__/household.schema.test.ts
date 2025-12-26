import { describe, it, expect } from "vitest";
import Ajv from "ajv/dist/2020";
import householdSchema from "../household.schema.json";

describe("Household Schema (2020-12)", () => {
  const ajv = new Ajv({ strict: true });
  const validate = ajv.compile(householdSchema);

  it("accepts valid household", () => {
    const valid = {
      householdId: "h1",
      houseLabel: "No. 01",
      status: "menetap",
    };

    expect(validate(valid)).toBe(true);
  });

  it("rejects extra PII fields", () => {
    const invalid = {
      householdId: "h1",
      houseLabel: "No. 01",
      status: "menetap",
      ownerName: "Budi",
    };

    expect(validate(invalid)).toBe(false);
  });
});
