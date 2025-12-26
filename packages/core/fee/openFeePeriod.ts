import type { StoragePort } from "../ports/storage";
import type { FeePeriod, FeeStatus } from "../../schemas/types/fee";
import type { Household } from "../../schemas/types/household";

const FEE_PERIOD_PREFIX = "fee-period:";
const FEE_STATUS_PREFIX = "fee-status:";
const HOUSEHOLD_PREFIX = "household:";

export async function openFeePeriod(
  storage: StoragePort,
  input: {
    feeId: string;
    periodId: string; // e.g. "2025-09"
    dueDate?: string;
  }
): Promise<FeePeriod> {
  const households = await storage.list<Household>(HOUSEHOLD_PREFIX);

  const period: FeePeriod = {
    periodId: input.periodId,
    feeId: input.feeId,
    totalHouseholds: households.length,
    dueDate: input.dueDate,
  };

  await storage.set(`${FEE_PERIOD_PREFIX}${period.periodId}`, period);

  // init fee status for each household
  for (const h of households) {
    const status: FeeStatus = {
      householdId: h.householdId,
      periodId: period.periodId,
      status: "unpaid",
      amountPaid: 0,
    };

    await storage.set(
      `${FEE_STATUS_PREFIX}${period.periodId}:${h.householdId}`,
      status
    );
  }

  return period;
}
