import type { StoragePort } from "../ports/storage";
import type { FeeDefinition } from "../../schemas/types/fee";

const FEE_PREFIX = "fee:";

export async function defineFee(
  storage: StoragePort,
  input: {
    name: string;
    amount: number;
    period: "monthly" | "once";
    components?: string[];
  }
): Promise<FeeDefinition> {
  const fee: FeeDefinition = {
    feeId: crypto.randomUUID(),
    name: input.name,
    amount: input.amount,
    period: input.period,
    components: input.components,
  };

  await storage.set(`${FEE_PREFIX}${fee.feeId}`, fee);
  return fee;
}
