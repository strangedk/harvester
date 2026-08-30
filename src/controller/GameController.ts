import { EntityData } from "@dto/EntityData";
import { GameModel } from "@model/GameModel";
import { isoGrid } from "@utils/IsoGrid";
import { GameView } from "@view/GameView";
import { BuildingsTileView } from "@view/tiles/BuildingsTileView";
import { EntityTileView } from "@view/tiles/EntityTileView";
import { TileViewBase } from "@view/tiles/TileViewBase";
import { Animations, animations, getAnimationsName, getRandomAnimationElement } from "./AnimationsController";
import { bus } from "@event/GameEvents";
import { Timer } from "@utils/Timer";
import { ResourceType } from "@enum/ResourceType";


export class GameController {
    constructor(
        private readonly model: GameModel,
        private readonly view: GameView,
    ) {
        this.model.update();

        this.init();
    }

    private readonly timer = new Timer();

    private init() {
        this.initTerrain();
        this.initEntities(animations.props1, 0.3);
        this.initEntities(animations.props2, 0.01);
        this.initEntities(animations.props3, 0.1)
        this.initEntities(animations.plants, 0.3);

        this.timer.add(1000, () => {
            const type = ResourceType.money;
            const amount = 1;

            this.model.resources.add(type, amount);
            bus.emit('resource.added', { type, amount });
        });

        this.timer.add(500, () => {
            this.addNewResourceBuilding();

            const type = 'resource';
            bus.emit('building.added', { type });
        });
    }

    private initTerrain() {
        const name = () => `grass-${Math.ceil(Math.random() * 7)}.png`;
        const { coords, mapWidth, mapHeight } = isoGrid;

        for (let i = 0; i < mapWidth; ++i) {
            for (let j = 0; j < mapHeight; ++j) {
                const { x, y } = coords[i][j];
                this.addTerrain(name(), x, y);
            }
        }
    }

    private initEntities(animations: Animations, entityCount: number = 0.1) {
        const type = getAnimationsName(animations);
        const name = () => getRandomAnimationElement(animations);
        const newCoords = isoGrid.coords.flat().sort(() => Math.random() - 0.5);

        for (const { x,y } of newCoords) {
            if (this.model.isOccupied(x,y)) continue;
            if (Math.random() > entityCount) continue;
            this.addEntity(type, name(), x,y);
        }

        this.view.sortIsometries();
    }

    private getViewClassByType(type: string): new (data: EntityData) => TileViewBase {
        switch (type) {
            case 'props1':
            case 'props2':
            case 'props3':
                return BuildingsTileView;
            default:
                return EntityTileView;
        }
    }

    private addNewResourceBuilding(): void {
        const type = 'props1';
        const name = getRandomAnimationElement(animations.props1);

        const newCoords = isoGrid.coords.flat().sort(() => Math.random() - 0.5);

        for (const { x,y } of newCoords) {
            if (!this.model.isOccupied(x,y)) {
                this.addEntity(type, name, x,y);
                break;
            }
        }
    }

    public addEntity(type: string, name: string, x: number, y: number): void {
        const entityData = this.model.createEntity(type, name, x, y);
        this.view.addViewEntity(entityData, this.getViewClassByType(type));
    }

    public addTerrain(name: string, x: number, y: number): void {
        const entityData = this.model.createTerrain(name, x, y);
        this.view.addTerrain(entityData);
    }
}