import { Container } from "pixi.js";
import type { Texture } from "pixi.js";
import type { SymbolId } from "../types.ts";
import { Reel } from "./Reel.ts";
import { CELL_SIZE } from "../gameConfigs/constants.ts";

export class Reelset extends Container {
  private reels: Reel[];

  constructor(bands: SymbolId[][], textures: Record<SymbolId, Texture>) {
    super();
    this.reels = bands.map((band, col) => {
      const reel = new Reel(band, textures);
      reel.x = col * CELL_SIZE;

      this.addChild(reel);
      return reel;
    });
  }

  setPositions(positions: number[]): void {
    this.reels.forEach((reel, i) => reel.setPosition(positions[i]));
  }
}


const paytable = {
  hv1: {
    3 : 10,
    4 : 20,
    5 : 50,
  }
}