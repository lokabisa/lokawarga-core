import type { StoragePort } from "../ports/storage";
import type { FeePaidEvent } from "../fee/events";

export async function appendLedgerFromFee(
  storage: StoragePort,
  event: FeePaidEvent
): Promise<void> {
  const entryId = `ledger:${event.periodId}:${event.householdId}:${event.feeId}`;

  // Idempotency guard
  const existing = await storage.get(entryId);
  if (existing) return;

  await storage.set(entryId, {
    entryId,
    type: "income",
    source: "fee",
    amount: event.amount,
    date: event.paidAt,
    meta: {
      feeId: event.feeId,
      periodId: event.periodId,
    },
  });
}
