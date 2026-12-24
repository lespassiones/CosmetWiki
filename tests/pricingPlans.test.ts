import { describe, expect, it } from "vitest";
import { PRICING_PLANS, TRIAL_NOTICE } from "@/lib/pricingPlans";

describe("essai gratuit", () => {
  it("n'est annoncé que sur l'annuel", () => {
    expect(PRICING_PLANS.filter((p) => p.trialLabel !== null).map((p) => p.period)).toEqual(["yearly"]);
    expect(TRIAL_NOTICE).toContain("annuel");
  });
});
