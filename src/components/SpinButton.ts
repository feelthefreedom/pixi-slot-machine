import { Container, Sprite, Texture } from "pixi.js";

export class SpinButton extends Container {

    constructor(spinTexture: Texture ) {
        super();

        const spinSprite = new Sprite(spinTexture);
        spinSprite.x = 260 * 4 / 2;
        spinSprite.y = 260 * 3 + 100;
        this.cursor = "pointer";

        this.addChild(spinSprite);
    }
}