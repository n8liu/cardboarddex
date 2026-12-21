import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api", () => ({
  getPortfolioValuation: vi.fn(() => Promise.reject(new Error("down"))),
  getCard: vi.fn(async (id: string) => ({ id, name: "Card", set_name: "Set", number: "1", printed_total: null, rarity: null, image_url: null, market_price: 10, market_source: "tcgapi" })),
  getCardPricing: vi.fn(async () => null),
}));

import { fetchPortfolioDataWithFallback } from "@/lib/portfolio";

describe("fetchPortfolioDataWithFallback", () => {
  it("weights duplicate binder copies in the client fallback", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const result = await fetchPortfolioDataWithFallback(["a", "a"]);
    expect(result.total_current_value).toBe(20);
    expect(result.total_cards).toBe(2);
  });
});
