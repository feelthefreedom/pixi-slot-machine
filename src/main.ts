import { Application } from "pixi.js";
import { PreloaderScreen } from "./screens/PreloaderScreen.ts";
import { loadAssets } from "./assets/load.ts";
import { GameScreen } from "./screens/GameScreen.ts";

(async () => {
  const app = new Application();
  await app.init({ 
    background: "#184550", 
    resizeTo: window
  });
  app.canvas.style.position = "absolute";


  const preloader = new PreloaderScreen();
  preloader.resize(app.screen.width, app.screen.height);
  app.stage.addChild(preloader);

  function onPreloaderResize(width: number, height: number): void {
    preloader.resize(width, height);
  }
  app.renderer.on("resize", onPreloaderResize);

  document.body.appendChild(app.canvas);

  const assets = await loadAssets((progress) => preloader.setProgress(progress));
    
  app.renderer.off("resize", onPreloaderResize);
  app.stage.removeChild(preloader);
  preloader.destroy({ children: true });


  const gameScreen = new GameScreen(assets);
  gameScreen.resize(app.screen.width, app.screen.height);
  app.renderer.on("resize", (width, height) => {
    gameScreen.resize(width, height);
  });

  app.stage.addChild(gameScreen);
})();
