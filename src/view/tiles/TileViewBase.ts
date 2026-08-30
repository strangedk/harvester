import { EntityData } from "@dto/EntityData";
import { Sprite } from "pixi.js";

export abstract class TileViewBase {
  public sprite: Sprite;

  constructor(public data: EntityData) {
    this.sprite = new Sprite();
  }
  
  abstract render(): void;
}