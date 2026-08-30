import { ResourceType } from "@enum/ResourceType";

export class Resources {
    private _resources: Map<ResourceType, number>;

    constructor() {
        this._resources = new Map<ResourceType, number>([
            [ResourceType.money, 0],
            [ResourceType.gold, 0],
            [ResourceType.wood, 0],
            [ResourceType.stone, 0],
            [ResourceType.food, 0],
        ]);
    }

    public get(type: ResourceType): number {
        return this._resources.get(type) ?? 0;
    }

    public set(type: ResourceType, amount: number): Resources {
        this._resources.set(type, amount);
        return this;
    }

    public add(type: ResourceType, amount: number): Resources {
        const current = this._resources.get(type) ?? 0;
        this._resources.set(type, current + amount);
        return this;
    }

    public subtract(type: ResourceType, amount: number): Resources {
        const current = this._resources.get(type) ?? 0;
        this._resources.set(type, current - amount);
        return this;
    }

    public hasEnough(type: ResourceType, amount: number): boolean {
        const current = this._resources.get(type) ?? 0;
        return current >= amount;
    }
    
    public get money(): number {
        return this.get(ResourceType.money);
    }

    public get gold(): number {
        return this.get(ResourceType.gold);
    }

    public get wood(): number {
        return this.get(ResourceType.wood);
    }

    public get stone(): number {
        return this.get(ResourceType.stone);
    }

    public get food(): number {
        return this.get(ResourceType.food);
    }

    public get resources(): ReadonlyMap<ResourceType, number> {
        return this._resources;
    }
}