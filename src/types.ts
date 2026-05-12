import type { Texture } from "pixi.js";

export type SymbolId = "hv1" | "hv2" | "hv3" | "hv4" | "lv1" | "lv2" | "lv3" | "lv4";

export type GameAssets = {
  pictures: Record<SymbolId, Texture>;
  ui: { spin: Texture };
};

export type Paytable = Record<SymbolId, Record<number, number>>;

export type WinLine = {
  paylineId: number;
  symbolId: SymbolId;
  count: number;
  amount: number;
};
