import type { Household, HouseholdStatus } from "../../schemas/types/household";
import type { StoragePort } from "../ports/storage";

const HOUSEHOLD_PREFIX = "household:";

export async function updateHousehold(
  storage: StoragePort,
  householdId: string,
  patch: {
    status?: HouseholdStatus;
    tags?: string[];
  }
): Promise<Household> {
  const key = `${HOUSEHOLD_PREFIX}${householdId}`;
  const existing = await storage.get<Household>(key);

  if (!existing) {
    throw new Error("Household not found");
  }

  const updated: Household = {
    ...existing,
    ...patch,
  };

  await storage.set(key, updated);

  return updated;
}
