import { Container } from "pixi.js";
import type { GameAssets } from "../types";
import { Reelset } from "../components/Reelset";
import { SpinButton } from "../components/SpinButton";
import { GameResult } from "../components/GameResult";
import { spin } from "../api/spin";
import { calculateWins } from "../gameConfigs/calculator";
import { BANDS, PAYLINES, CELL_SIZE, ROWS, PAYTABLE } from "../gameConfigs/constants";

// I named it a screen following the task, otherwise it would be a GameScene
export class GameScreen extends Container {
    private reelset: Reelset;
    private spinButton: SpinButton;
    private gameResult: GameResult;

    constructor(textures: GameAssets) {
        super();

            this.reelset = new Reelset(BANDS, textures.pictures);
            this.addChild(this.reelset);

            this.spinButton = new SpinButton(textures.ui.spin);
            this.spinButton.eventMode = "static";
            this.spinButton.on("pointerdown", () => this.handleSpin());
            this.addChild(this.spinButton);

            this.gameResult = new GameResult();
            this.addChild(this.gameResult);

            const width = BANDS.length * CELL_SIZE;
            this.pivot.set(width / 2);

            this.scale.set(0.80);
    }

    resize(width: number, height: number): void {
        this.x = width / 2;
        this.y = height / 2;
    }

    private async handleSpin() {
        const newPositions: number[] = await spin(BANDS.length, BANDS[0].length);
        this.reelset.setPositions(newPositions);
        const wins = calculateWins(newPositions, BANDS, PAYLINES, PAYTABLE);
        this.gameResult.setResult(wins);
    }
}