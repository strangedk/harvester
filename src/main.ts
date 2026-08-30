import { Application, Assets } from "pixi.js";
import { GameModel } from "@model/GameModel";
import { GameController } from "@controller/GameController";
import { GameView } from "@view/GameView";
import { bus } from "@event/GameEvents";
import manifest from "./manifest";

(async () => {
  // Create a new application
  const app = new Application();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (globalThis as any).__PIXI_APP__ = app;

  // Initialize the application
  await app.init({ background: "#1099bb", resizeTo: window });
  app.renderer.on('resize', () => bus.emit('resize'));

  // Append the application canvas to the document body
  document.getElementById("pixi-container")!.appendChild(app.canvas);

  const createMVC = () => {
      const model = new GameModel();
      const view = new GameView(app);
      const controller = new GameController(model, view);

      return { model, controller, view };
  };

  // Making types for the manifest items
  const manifestData: { alias: string, src: string }[] = manifest;

  manifestData.forEach(item => Assets.add(item));
  await Assets.load(manifestData.map(item => item.alias));

  const { view } = createMVC();

  app.stage.addChild(view);
})();
