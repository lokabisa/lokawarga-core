import type { Household, HouseholdStatus } from "../../schemas/types/household";
import type { StoragePort } from "../ports/storage";

const HOUSEHOLD_PREFIX = "household:";

export async function addHousehold(
  storage: StoragePort,
  input: {
    houseLabel: string;
    status: HouseholdStatus;
    tags?: string[];
  }
): Promise<Household> {
  const household: Household = {
    householdId: crypto.randomUUID(),
    houseLabel: input.houseLabel,
    status: input.status,
    tags: input.tags,
  };

  await storage.set(`${HOUSEHOLD_PREFIX}${household.householdId}`, household);

  return household;
}
