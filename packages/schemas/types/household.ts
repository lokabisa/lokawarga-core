export type HouseholdStatus = "menetap" | "kontrak" | "kosong";

export interface Household {
  householdId: string;
  houseLabel: string;
  status: HouseholdStatus;
  tags?: string[];
}
