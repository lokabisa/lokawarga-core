export type FeePeriodType = "monthly" | "once";

export interface FeeDefinition {
  feeId: string;
  name: string;
  amount: number;
  period: FeePeriodType;
  components?: string[];
}

export interface FeePeriod {
  periodId: string; // e.g. "2025-09"
  feeId: string;
  totalHouseholds: number;
  dueDate?: string; // ISO date
}

export type FeePaymentStatus = "paid" | "unpaid" | "partial";

export interface FeeStatus {
  householdId: string;
  periodId: string;
  status: FeePaymentStatus;
  amountPaid: number;
}
