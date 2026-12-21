import { describe, expect, it } from "vitest";
import { resolveFoilType } from "@/components/ui/holo-card";

describe("resolveFoilType", () => {
  it.each([
    ["Rare Holo", "holo"],
    ["Double Rare", "ultra"],
    ["Ultra Rare", "ultra"],
    ["AR", "cosmic"],
    ["Special Illustration Rare", "cosmic"],
    ["Hyper Rare", "gold"],
  ])("%s → %s", (rarity, expected) => {
    expect(resolveFoilType(rarity)).toBe(expected);
  });
});
