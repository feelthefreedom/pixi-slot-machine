import { Container, Text } from "pixi.js";

export class PreloaderScreen extends Container {
  private progressText: Text;

  constructor() {
    super();

    this.progressText = new Text({
      text: "0%",
      style: {
        fontFamily: "Arial",
        fontSize: 24,
        fill: 0xff1010,
        align: "center",
      },
    });
    this.progressText.anchor.set(0.5);
    this.addChild(this.progressText);
  }

  setProgress(progress: number): void {
    this.progressText.text = `${Math.round(progress * 100)}%`;
  }

  resize(width: number, height: number): void {
    this.x = width / 2;
    this.y = height / 2;
  }
}
