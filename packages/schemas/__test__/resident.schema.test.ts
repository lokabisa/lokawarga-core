import { describe, it, expect } from "vitest";
import Ajv from "ajv/dist/2020";
import residentSchema from "../resident.schema.json";

describe("Resident Schema", () => {
  const ajv = new Ajv();
  const validate = ajv.compile(residentSchema);

  it("accepts valid resident", () => {
    expect(
      validate({
        residentId: "r1",
        householdId: "h1",
        ageGroup: "dewasa",
      })
    ).toBe(true);
  });

  it("rejects PII fields", () => {
    expect(
      validate({
        residentId: "r1",
        householdId: "h1",
        nik: "3201xxxx",
      })
    ).toBe(false);
  });
});
