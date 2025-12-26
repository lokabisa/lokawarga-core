import type { Resident, AgeGroup } from "../../schemas/types/resident";
import type { StoragePort } from "../ports/storage";

const RESIDENT_PREFIX = "resident:";

export async function listResidents(
  storage: StoragePort,
  filter?: {
    householdId?: string;
    ageGroup?: AgeGroup;
    socialTag?: string;
  }
): Promise<Resident[]> {
  const all = await storage.list<Resident>(RESIDENT_PREFIX);

  if (!filter) return all;

  return all.filter((r) => {
    if (filter.householdId && r.householdId !== filter.householdId) {
      return false;
    }
    if (filter.ageGroup && r.ageGroup !== filter.ageGroup) {
      return false;
    }
    if (filter.socialTag && !r.socialTags?.includes(filter.socialTag)) {
      return false;
    }
    return true;
  });
}
