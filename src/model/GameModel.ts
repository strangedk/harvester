import { EntityData } from "@dto/EntityData";
import { Resources } from "@dto/Resources";

export class GameModel {
    public terrainLayer: EntityData[][] = [[]];
    public entityLayer: EntityData[][] = [[]];

    public readonly resources = new Resources();
    
    constructor() {
    }
    
    public update() {
    }

    public isOccupied(x: number, y: number): boolean {
        return !!this.entityLayer[x]?.[y];
    }

    public createEntity(type: string, name: string, x: number, y: number): EntityData {
        if (!this.entityLayer[x]) {
            this.entityLayer[x] = [];
        }
        this.entityLayer[x][y] = new EntityData(type, name, x, y);
        return this.entityLayer[x][y];
    }

    public createTerrain(name: string, x: number, y: number): EntityData {
        if (!this.terrainLayer[x]) {
            this.terrainLayer[x] = [];
        }
        this.terrainLayer[x][y] = new EntityData('grass', name, x, y);
        return this.terrainLayer[x][y];
    }
}