type Handler = () => void;
type Timers = Record<number, number>;
type Handlers = Record<number, Handler[]>;

export class Timer {
    private _timers: Timers = {};
    private _handlers: Handlers = {};

    private addInterval(interval: number) {
        const updater = () => this._handlers[interval]?.forEach(handler => handler?.());
        const id = window.setInterval(updater, interval);
        this._timers[interval] = id;
    }

    private removeInterval(interval: number) {
        const id = this._timers[interval];
        window.clearInterval(id);
        delete this._timers[interval];
    }

    public add(interval: number, handler: Handler): void {
        (this._handlers[interval] ??= []).push(handler);
        if (!this._timers[interval]) {
            this.addInterval(interval);
        }
    }

    public remove(interval: number, handler: Handler) {
        const toRemoveIndex = this._handlers[interval].findIndex(value => value === handler);
        this._handlers[interval].splice(toRemoveIndex, 1);
    }

    public getExample() {
        this._handlers;
    }

    public get(handler: Handler) {
        Object
            .keys(this._handlers)
            .map(Number)
            .forEach(key => {
                this
                    ._handlers[key]
                    .forEach((h: Handler) => {
                        if (h === handler) {
                            return key;
                        }
                    });
        });
    }
}