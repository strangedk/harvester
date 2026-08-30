/*

Forumula with raw cartesian coordinates:
isoX = (cartX - cartY);
isoY = (cartX + cartY) / 2;

Formula with indexes and tile width/height:
isoX = (indexX - indexY) * (tileWidth / 2);
isoY = (indexX + indexY) * (tileHeight / 2);

*/

import { Point } from "pixi.js";

class IsoGrid {
    public readonly tileWidth = 128;
    public readonly tileHeight = 64;
    public readonly mapWidth = 16;
    public readonly mapHeight = 16;

    // Isometric coordinates for each tile in the grid
    public readonly coords: Point[][] = [];
    
    constructor() {
        const {tileWidth, tileHeight, mapWidth, mapHeight} = this;

        for (let i = 0; i < mapWidth; ++i) {
            this.coords[i] = [];
            for (let j = 0; j < mapHeight; ++j) {
                const iso = this.toIso(i, j, tileWidth, tileHeight);
                this.coords[i][j] = iso;
            }
        }
    }

    public fromCartesianToIso(cartX: number, cartY: number): Point {
        const indexes = this.toGrid(cartX, cartY);
        return this.toIso(indexes.x, indexes.y);
    }
    
    // From: Indexes (i, j) To: Isometric coordinates (x, y)
    public toIso(i: number, j: number, tileWidth = this.tileWidth, tileHeight = this.tileHeight): Point {
        return new Point(
            (i - j) * (tileWidth / 2),
            (i + j) * (tileHeight / 2)
        );
    }

    // From: Cartesian coordinates (x, y) To: Indexes (i, j)
    public toGrid(isoX: number, isoY: number, tileWidth = this.tileWidth, tileHeight = this.tileHeight): Point {
        return new Point(
            Math.floor((isoY / (tileHeight / 2) + isoX / (tileWidth / 2)) / 2),
            Math.floor((isoY / (tileHeight / 2) - isoX / (tileWidth / 2)) / 2));
    }
}

export const isoGrid = new IsoGrid();