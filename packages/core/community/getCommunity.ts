import type { Community } from "../../schemas/types/community";
import type { StoragePort } from "../ports/storage";

const COMMUNITY_KEY = "community:current";

export async function getCommunity(
  storage: StoragePort
): Promise<Community | null> {
  return storage.get<Community>(COMMUNITY_KEY);
}
