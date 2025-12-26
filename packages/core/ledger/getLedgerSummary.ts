import type { StoragePort } from "../ports/storage";
import type { LedgerEntry } from "../../schemas/types/ledger";

const LEDGER_PREFIX = "ledger:";

export async function getLedgerSummary(storage: StoragePort): Promise<{
  totalIncome: number;
  totalExpense: number;
  balance: number;
}> {
  const entries = await storage.list<LedgerEntry>(LEDGER_PREFIX);

  let totalIncome = 0;
  let totalExpense = 0;

  for (const e of entries) {
    if (e.type === "income") {
      totalIncome += e.amount;
    } else {
      totalExpense += e.amount;
    }
  }

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
}
