import mitt from "mitt";

export type BuildingType = "house" | "warehouse" | "resource";
export type ResourcesType = "gold" | "wood" | "stone" | "food" | "money";
export type WorkerType = "worker";
export type Update = "update";

export type GameEvents = {
    "resize": void;

    "update": { type: Update };
    
    "resource.added": { type: ResourcesType, amount: number };
    "resource.removed": { type: ResourcesType, amount: number };

    "building.added": { type: BuildingType };
    "building.removed": { type: BuildingType };

    "worker.added": { type: WorkerType };
}

export const bus = mitt<GameEvents>();