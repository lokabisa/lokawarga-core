import { describe, it, expect } from "vitest";
import Ajv from "ajv/dist/2020";
import residentSchema from "../resident.schema.json";

const ajv = new Ajv();
const validate = ajv.compile(residentSchema);

describe("PII Guard", () => {
  it("rejects phone number field", () => {
    const data = {
      residentId: "r1",
      householdId: "h1",
      phone: "08123456789",
    };

    expect(validate(data)).toBe(false);
  });
});
