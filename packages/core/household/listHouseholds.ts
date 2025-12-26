import type { Household } from "../../schemas/types/household";
import type { StoragePort } from "../ports/storage";

const HOUSEHOLD_PREFIX = "household:";

export async function listHouseholds(
  storage: StoragePort
): Promise<Household[]> {
  return storage.list<Household>(HOUSEHOLD_PREFIX);
}
