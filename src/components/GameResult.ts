import { Container, Text } from "pixi.js";
import type { WinLine } from "../types.ts";
import { formatWins } from "../utils/formatWins.ts";

export class GameResult extends Container {
  private result: string = formatWins([]);
  private text: Text;

  constructor() {
    super();

    this.text = new Text({
      text: this.result,
      style: { fill: 0xffffff, fontSize: 32 },
    });
    this.text.x = 0;
    this.text.y = 260 * 3 + 40;

    this.addChild(this.text);
  }

  setResult(wins: WinLine[]): void {
    this.result = formatWins(wins);
    this.render();
  }

  private render(): void {
    this.text.text = this.result;
  }
}
