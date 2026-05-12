import { Container, Sprite } from "pixi.js";
import type { Texture } from "pixi.js";
import type { SymbolId } from "../types.ts";
import { ROWS, CELL_SIZE } from "../gameConfigs/constants.ts";

export class Reel extends Container {
  private band: SymbolId[];
  private textures: Record<SymbolId, Texture>;
  private sprites: Sprite[] = [];

  constructor(band: SymbolId[], textures: Record<SymbolId, Texture>) {
    super();

    this.band = band;
    this.textures = textures;

    for (let row = 0; row < ROWS; row++) {
      const sprite = new Sprite(textures[band[row]]);
      sprite.y = row * CELL_SIZE;
      this.addChild(sprite);
      this.sprites.push(sprite);
    }
  }

  setPosition(pos: number): void {
    for (let row = 0; row < ROWS; row++) {
      const symbolId = this.band[(pos + row) % this.band.length];
      this.sprites[row].texture = this.textures[symbolId];
    }
  }
}
