import type { Resident, AgeGroup, Gender } from "../../schemas/types/resident";

import type { StoragePort } from "../ports/storage";

const RESIDENT_PREFIX = "resident:";

export async function addResident(
  storage: StoragePort,
  input: {
    householdId: string;
    displayName?: string;
    ageGroup?: AgeGroup;
    gender?: Gender;
    socialTags?: string[];
  }
): Promise<Resident> {
  const resident: Resident = {
    residentId: crypto.randomUUID(),
    householdId: input.householdId,
    displayName: input.displayName,
    ageGroup: input.ageGroup,
    gender: input.gender,
    socialTags: input.socialTags,
  };

  await storage.set(`${RESIDENT_PREFIX}${resident.residentId}`, resident);

  return resident;
}
