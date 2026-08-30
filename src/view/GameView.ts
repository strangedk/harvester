import gsap from "gsap";
import { bus } from "@event/GameEvents";
import { Application, Assets, Container, Sprite } from "pixi.js";
import { EntityData } from "src/dto/EntityData";
import { TerrainTileView } from "./tiles/TerrainTileView";
import { TileViewBase } from "./tiles/TileViewBase";
import { isoGrid } from "@utils/IsoGrid";

export class GameView extends Container {
    private bgSprite: Sprite = new Sprite();
    private bgSmoke: Sprite = new Sprite();
    private readonly isoContainer: Container;

    private readonly isoTerrain: Container;
    private readonly isoEntities: Container;

    constructor(private readonly app: Application) {
        super();

        this.addBackground();
        this.addBehavior();

        // Common container for isometric layers
        this.isoContainer = new Container();

        this.isoTerrain = new Container();
        this.isoEntities = new Container();

        this.isoContainer.addChild(this.isoTerrain);
        this.isoContainer.addChild(this.isoEntities);

        this.resize();

        this.addChild(this.isoContainer);
        this.isoContainer.position.set(this.app.screen.width / 2, this.app.screen.height / 6);

        bus.on('resize', () => this.resize());

        bus.on('building.added', ({ type }) => {
            this.sortIsometries();
        });
        bus.on('building.removed', ({ type }) => {
            this.sortIsometries();
        });

        // bus.on('resource.added', ({ type, amount }) => {
            
        //});
    }

    public sortIsometries() {
        this.isoEntities.sortableChildren = true;

        for (const child of this.isoEntities.children) {
            const toGrid = isoGrid.toGrid(child.position.x, child.position.y);
            const point = isoGrid.toIso(toGrid.x, toGrid.y);            
            child.zIndex = point.x + point.y;
        }

        // Now sortChildren() are using zIndex to calculate
        this.isoEntities.sortChildren();
    }

    private addBehavior() {
        document.addEventListener('mousemove', (e) => {
            let offsetX = this.app.screen.width / 2 - e.clientX/20;
            let offsetY = this.app.screen.height / 2 - e.clientY/20;
            this.bgSmoke.position.set(offsetX, offsetY);

            offsetX = this.app.screen.width / 2 - e.clientX/40;
            offsetY = this.app.screen.height / 2 - e.clientY/40;

            this.bgSprite.position.set(offsetX, offsetY);
        });

        document.addEventListener('wheel', (e) => {
            const scaleChange = e.deltaY * -0.001;

            gsap.to(this.bgSmoke.scale, {
                x: Math.min(2, Math.max(4, this.bgSmoke.scale.x + scaleChange)),
                y: Math.min(2, Math.max(4, this.bgSmoke.scale.x + scaleChange)),
                duration: 0.8,
            });

            gsap.to(this.bgSprite.scale, {
                x: Math.min(1.3, Math.max(0.25, this.bgSprite.scale.x + scaleChange)),
                y: Math.min(1.3, Math.max(0.25, this.bgSprite.scale.x + scaleChange)),
                duration: 0.4,
            });
            
            gsap.to(this.isoContainer.scale, {
                x: Math.min(1, Math.max(0.25, this.isoContainer.scale.x + scaleChange)),
                y: Math.min(1, Math.max(0.25, this.isoContainer.scale.x + scaleChange)),
                duration: 0.2,
            });
        })
    }

    private addBackground() {
        this.bgSprite = Sprite.from(Assets.get('bg'));
        this.bgSprite.anchor.set(0.5);
        this.bgSprite.position.set(this.app.screen.width / 2, this.app.screen.height / 2);
        this.addChild(this.bgSprite);

        this.bgSmoke = Sprite.from(Assets.get('smoke'));
        this.bgSmoke.anchor.set(0.5);
        this.bgSmoke.scale.set(2);
        this.bgSmoke.position.set(this.app.screen.width / 2, this.app.screen.height / 2);
        this.addChild(this.bgSmoke);
    }

    private resize() {
        const bounds = this.isoContainer.getLocalBounds();
        this.isoContainer.pivot.set(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
        this.isoContainer.position.set(this.app.screen.width / 2, this.app.screen.height / 2);
    }

    public addTerrain(entityData: EntityData): void {
        const tileView: TileViewBase = new TerrainTileView(entityData);
        tileView.render();
        this.isoTerrain.addChild(tileView.sprite);
    }

    public addViewEntity(entityData: EntityData, viewClass: new (data: EntityData) => TileViewBase): void {
        const tileView: TileViewBase = new viewClass(entityData);
        tileView.render();
        this.isoEntities.addChild(tileView.sprite);
    }
}