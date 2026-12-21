import { expect, it } from "vitest";
import { getPokemonByIdOrSlug } from "@/lib/pokedex-data";

it("only treats plain integers as dex numbers", () => {
  expect(getPokemonByIdOrSlug("1e3")).toBeUndefined();
  expect(getPokemonByIdOrSlug("0x19")).toBeUndefined();
  expect(getPokemonByIdOrSlug("25")?.name).toBe("Pikachu");
});
