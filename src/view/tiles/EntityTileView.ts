import { Assets } from "pixi.js";
import { TileViewBase } from "./TileViewBase";

export class EntityTileView extends TileViewBase {
  render(): void {
    const texture = Assets.get(this.data.type).textures[this.data.name];
    this.sprite.texture = texture;
    this.sprite.anchor.set(0.5, 1);
    this.sprite.position.set(this.data.x, this.data.y);
  }
}
