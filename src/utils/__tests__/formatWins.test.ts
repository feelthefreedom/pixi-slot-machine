import { describe, it, expect } from "vitest";
import { formatWins } from "../formatWins.ts";
import type { WinLine } from "../../types.ts";

describe("formatWins", () => {
  it("formats a single payline 3 lv3 x3 win", () => {
    const wins: WinLine[] = [
      { paylineId: 3, symbolId: "lv3", count: 3, amount: 1 },
    ];

    expect(formatWins(wins)).toBe(
      "Total wins: 1\npayline 3, lv3 x3, 1",
    );
  });

  it("formats two wins on paylines 2 and 5 with a total of 6", () => {
    const wins: WinLine[] = [
      { paylineId: 2, symbolId: "hv2", count: 3, amount: 5 },
      { paylineId: 5, symbolId: "lv3", count: 3, amount: 1 },
    ];

    expect(formatWins(wins)).toBe(
      "Total wins: 6\npayline 2, hv2 x3, 5\npayline 5, lv3 x3, 1",
    );
  });

  it("formats a 4 of kind lv1 win on payline 6 with total of 5", () => {
    const wins: WinLine[] = [
      { paylineId: 6, symbolId: "lv1", count: 4, amount: 5 },
    ];

    expect(formatWins(wins)).toBe(
      "Total wins: 5\npayline 6, lv1 x4, 5",
    );
  });

  it("returns only the header for an empty wins array for positions [18,9,2,0,12]", () => {
    expect(formatWins([])).toBe("Total wins: 0");
  });
});
