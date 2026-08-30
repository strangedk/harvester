import { Container } from 'pixi.js';

export class WorkerView extends Container {
    private sprite: PIXI.Sprite;
    private unitData: UnitData;
    private payload: Resources;
    private collecting: boolean = false;

    constructor(unitData: UnitData) {
        super();
        this.unitData = unitData;
        this.payload = new Resources();

        this.sprite = PIXI.Sprite.from('worker_vehicle.png');
        this.sprite.anchor.set(0.5);
        this.addChild(this.sprite);

        this.position.set(unitData.x, unitData.y);
        this.interactive = true;
        this.on('pointerdown', this.onSelect.bind(this));
    }

    update(delta: number) {
        // Move towards target if set
        if (this.unitData.target) {
            const dx = this.unitData.target.x - this.x;
            const dy = this.unitData.target.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 1) {
                this.x += (dx / dist) * this.unitData.speed * delta;
                this.y += (dy / dist) * this.unitData.speed * delta;
            } else if (this.collecting) {
                this.collectResource();
            }
        }
    }

    collectResource() {
    }

    deliverResources() {
    }

    atBase() {
    }

    onSelect() {
    }

    startCollecting() {
    }
}