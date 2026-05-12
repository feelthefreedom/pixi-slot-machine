import { describe, it, expect } from "vitest";
import { calculateWins } from "../calculator.ts";
import { BANDS, PAYLINES, PAYTABLE } from "../constants.ts";
import type { WinLine } from "../../types.ts";

describe("calculateWins", () => {
  it("returns a win on payline 3 for positions [0,0,0,0,0]", () => {
    const wins = calculateWins([0, 0, 0, 0, 0], BANDS, PAYLINES, PAYTABLE);

    expect(wins).toEqual<WinLine[]>([
      { paylineId: 3, symbolId: "lv3", count: 3, amount: 1 },
    ]);
  });

  it("returns wins on paylines 2 and 5 for positions [0,11,1,10,14]", () => {
    const wins = calculateWins([0, 11, 1, 10, 14], BANDS, PAYLINES, PAYTABLE);

    expect(wins).toEqual<WinLine[]>([
      { paylineId: 2, symbolId: "hv2", count: 3, amount: 5 },
      { paylineId: 5, symbolId: "lv3", count: 3, amount: 1 },
    ]);
  });

  it("returns a win on payline 6 for positions [5,14,9,9,16]", () => {
    const wins = calculateWins([5, 14, 9, 9, 16], BANDS, PAYLINES, PAYTABLE);

    expect(wins).toEqual<WinLine[]>([
      { paylineId: 6, symbolId: "lv1", count: 4, amount: 5 },
    ]);
  });

  it("returns no wins for positions [1,16,2,15,0]", () => {
    const wins = calculateWins([1, 16, 2, 15, 0], BANDS, PAYLINES, PAYTABLE);

    expect(wins).toEqual<WinLine[]>([]);
  });

  it("returns no wins for positions [18,9,2,0,12]", () => {
    const wins = calculateWins([18, 9, 2, 0, 12], BANDS, PAYLINES, PAYTABLE);

    expect(wins).toEqual<WinLine[]>([]);
  });
});
