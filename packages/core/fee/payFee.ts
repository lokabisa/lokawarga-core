import type { StoragePort } from "../ports/storage";
import type { FeePaidEvent } from "./events";

export async function payFee(
  storage: StoragePort,
  input: {
    feeId: string;
    periodId: string;
    householdId: string;
    amount: number;
    paidAt: string;
  }
): Promise<FeePaidEvent> {
  const event: FeePaidEvent = {
    type: "fee.paid",
    feeId: input.feeId,
    periodId: input.periodId,
    householdId: input.householdId,
    amount: input.amount,
    paidAt: input.paidAt,
  };

  // (opsional) simpan status fee di storage jika perlu
  await storage.set(`fee:payment:${input.feeId}:${input.householdId}`, {
    amount: input.amount,
    paidAt: input.paidAt,
  });

  return event;
}
