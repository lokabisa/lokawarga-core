import type { StoragePort } from "../ports/storage";
import type { Household } from "../../schemas/types/household";
import type { Resident } from "../../schemas/types/resident";

const HOUSEHOLD_PREFIX = "household:";
const RESIDENT_PREFIX = "resident:";

export async function getCommunityStats(storage: StoragePort): Promise<{
  totalHouseholds: number;
  totalResidents: number;
}> {
  const households = await storage.list<Household>(HOUSEHOLD_PREFIX);
  const residents = await storage.list<Resident>(RESIDENT_PREFIX);

  return {
    totalHouseholds: households.length,
    totalResidents: residents.length,
  };
}
