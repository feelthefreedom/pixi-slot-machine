import type { Paytable, SymbolId, WinLine } from "../types.ts";
import { ROWS } from "./constants.ts";

export function buildVisibleGrid(positions: number[], bands:  SymbolId[][]): SymbolId[][] {
  const grid: SymbolId[][] = [];

  for (let row = 0; row < ROWS; row++) {
    const rowSymbols: SymbolId[] = [];

    for (let reel = 0; reel < bands.length; reel++) {
      const band = bands[reel];
      rowSymbols.push(band[(positions[reel] + row) % band.length]);
    }
    grid.push(rowSymbols);
  }

  return grid;
}

export function calculateWins(positions: number[], bands: SymbolId[][], paylines: number[][], paytable: Paytable): WinLine[] {
  const grid = buildVisibleGrid(positions, bands);
  const wins: WinLine[] = [];

  paylines.forEach((payline, index) => {
    const firstRow = payline[0];
    const firstSymbol = grid[firstRow][0];
    let count = 1;

    for (let reel = 1; reel < payline.length; reel++) {
      const row = payline[reel];
      const symbol = grid[row][reel];

      if (symbol === firstSymbol) {
        count++;
      } else {
        break;
      }
    }

    if (count >= 3) {
      wins.push({
        paylineId: index + 1,
        symbolId: firstSymbol,
        count,
        amount: paytable[firstSymbol][count],
      });
    }
  });

  return wins;
}

