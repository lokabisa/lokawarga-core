import type { StoragePort } from "../ports/storage";
import type { LedgerEntry, LedgerEntryType } from "../../schemas/types/ledger";

const LEDGER_PREFIX = "ledger:";

export async function addLedgerEntry(
  storage: StoragePort,
  input: {
    type: LedgerEntryType;
    category: string;
    amount: number;
    note?: string;
    date?: string;
  }
): Promise<LedgerEntry> {
  const entry: LedgerEntry = {
    entryId: crypto.randomUUID(),
    type: input.type,
    category: input.category,
    amount: input.amount,
    note: input.note,
    date: input.date ?? new Date().toISOString().slice(0, 10),
  };

  await storage.set(`${LEDGER_PREFIX}${entry.entryId}`, entry);
  return entry;
}
