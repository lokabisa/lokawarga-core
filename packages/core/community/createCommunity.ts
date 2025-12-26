import type { Community } from "../../schemas/types/community";
import type { StoragePort } from "../ports/storage";

const COMMUNITY_KEY = "community:current";

export async function createCommunity(
  storage: StoragePort,
  input: {
    name: string;
    regionLabel?: string;
  }
): Promise<Community> {
  const community: Community = {
    communityId: crypto.randomUUID(),
    name: input.name,
    regionLabel: input.regionLabel,
    createdAt: new Date().toISOString(),
  };

  await storage.set(COMMUNITY_KEY, community);

  return community;
}
