export type LedgerEntryType = "income" | "expense";

export interface LedgerEntry {
  entryId: string;
  type: LedgerEntryType;
  category: string;
  amount: number;
  date: string; // ISO date (YYYY-MM-DD)
  note?: string;
}

export interface LedgerSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
