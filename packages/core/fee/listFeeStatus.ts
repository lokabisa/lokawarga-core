import type { StoragePort } from "../ports/storage";
import type { FeeStatus } from "../../schemas/types/fee";

const FEE_STATUS_PREFIX = "fee-status:";

export async function listFeeStatus(
  storage: StoragePort,
  periodId: string
): Promise<FeeStatus[]> {
  return storage.list<FeeStatus>(`${FEE_STATUS_PREFIX}${periodId}:`);
}
