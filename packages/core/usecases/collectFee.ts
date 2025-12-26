import type { StoragePort } from "../ports/storage";
import { payFee } from "../fee/payFee";
import { appendLedgerFromFee } from "../ledger/appendFromFee";

export async function collectFee(
  storage: StoragePort,
  input: {
    feeId: string;
    periodId: string;
    householdId: string;
    amount: number;
    paidAt: string;
  }
): Promise<void> {
  const event = await payFee(storage, input);
  await appendLedgerFromFee(storage, event);
}
