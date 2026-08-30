import { Assets, Graphics } from "pixi.js";
import { TileViewBase } from "./TileViewBase";

export class BuildingsTileView extends TileViewBase {
  render(): void {
    const texture = Assets.get(this.data.type).textures[this.data.name];
    this.sprite.texture = texture;
    this.sprite.anchor.set(0.5, 1);
    this.sprite.scale.set(0.4);
    this.sprite.position.set(this.data.x, this.data.y);

    this.sprite.eventMode = 'static';
    const g = new Graphics()
      .circle(this.sprite.width / 1.3, this.sprite.height / 1.3, this.sprite.height / 1.3)
      .fill(0xff0000);
    g.position.set(-this.sprite.width/2, -this.sprite.height * 1.5);

    this.sprite.on('pointerover', (e) => {
      this.sprite.tint = 0xffaaaa;
      this.sprite.cursor = 'pointer';
    });
    this.sprite.on('pointerout', (e) => {
      this.sprite.tint = null;
      this.sprite.cursor = null;
    });
  }
}
