import type { StoragePort } from "../ports/storage";
import type { LedgerEntry } from "../../schemas/types/ledger";

const LEDGER_PREFIX = "ledger:";

export async function listLedgerEntries(
  storage: StoragePort,
  filter?: {
    category?: string;
    fromDate?: string;
    toDate?: string;
  }
): Promise<LedgerEntry[]> {
  const all = await storage.list<LedgerEntry>(LEDGER_PREFIX);

  if (!filter) return all;

  return all.filter((e) => {
    if (filter.category && e.category !== filter.category) {
      return false;
    }
    if (filter.fromDate && e.date < filter.fromDate) {
      return false;
    }
    if (filter.toDate && e.date > filter.toDate) {
      return false;
    }
    return true;
  });
}
