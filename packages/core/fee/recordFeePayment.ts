import type { StoragePort } from "../ports/storage";
import type { FeeStatus } from "../../schemas/types/fee";

const FEE_STATUS_PREFIX = "fee-status:";

export async function recordFeePayment(
  storage: StoragePort,
  input: {
    householdId: string;
    periodId: string;
    amountPaid: number;
  }
): Promise<FeeStatus> {
  const key = `${FEE_STATUS_PREFIX}${input.periodId}:${input.householdId}`;
  const existing = await storage.get<FeeStatus>(key);

  if (!existing) {
    throw new Error("Fee status not found");
  }

  const totalPaid = existing.amountPaid + input.amountPaid;

  const updated: FeeStatus = {
    ...existing,
    amountPaid: totalPaid,
    status: totalPaid > 0 ? "partial" : "unpaid",
  };

  await storage.set(key, updated);
  return updated;
}
