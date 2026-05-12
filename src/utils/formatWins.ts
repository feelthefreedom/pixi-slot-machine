import type { WinLine } from "../types.ts";

export function formatWins(wins: WinLine[]): string {
  const total = wins.reduce((sum, win) => sum + win.amount, 0);
  const header = `Total wins: ${total}`;

  if (wins.length === 0) {
    return header
  };

  const lines = wins.map(
    (win) => `payline ${win.paylineId}, ${win.symbolId} x${win.count}, ${win.amount}`,
  );

  return [header, ...lines].join("\n");
}
