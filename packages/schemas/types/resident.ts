export type AgeGroup = "balita" | "anak" | "remaja" | "dewasa" | "lansia";

export type Gender = "male" | "female";

export interface Resident {
  residentId: string;
  householdId: string;

  /**
   * Optional local label.
   * Not a legal or global identifier.
   */
  displayName?: string;

  ageGroup?: AgeGroup;
  gender?: Gender;

  /**
   * Flexible local tags
   * e.g. ['lansia', 'bantuan', 'disabilitas']
   */
  socialTags?: string[];
}
