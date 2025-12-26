import type { Resident, AgeGroup, Gender } from "../../schemas/types/resident";
import type { StoragePort } from "../ports/storage";

const RESIDENT_PREFIX = "resident:";

export async function updateResident(
  storage: StoragePort,
  residentId: string,
  patch: {
    displayName?: string;
    ageGroup?: AgeGroup;
    gender?: Gender;
    socialTags?: string[];
  }
): Promise<Resident> {
  const key = `${RESIDENT_PREFIX}${residentId}`;
  const existing = await storage.get<Resident>(key);

  if (!existing) {
    throw new Error("Resident not found");
  }

  const updated: Resident = {
    ...existing,
    ...patch,
  };

  await storage.set(key, updated);

  return updated;
}
