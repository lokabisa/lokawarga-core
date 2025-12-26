export type FeePaidEvent = {
  type: "fee.paid";
  feeId: string;
  periodId: string;
  householdId: string;
  amount: number;
  paidAt: string; // ISO date
};
