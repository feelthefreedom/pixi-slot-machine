import { Assets } from "pixi.js";
import type { GameAssets } from "../types.ts";
import hv1Url from "./hv1_symbol.png";
import hv2Url from "./hv2_symbol.png";
import hv3Url from "./hv3_symbol.png";
import hv4Url from "./hv4_symbol.png";
import lv1Url from "./lv1_symbol.png";
import lv2Url from "./lv2_symbol.png";
import lv3Url from "./lv3_symbol.png";
import lv4Url from "./lv4_symbol.png";
import spinButtonUrl from "./spin_button.png";

Assets.addBundle("pictures", {
  hv1: hv1Url,
  hv2: hv2Url,
  hv3: hv3Url,
  hv4: hv4Url,
  lv1: lv1Url,
  lv2: lv2Url,
  lv3: lv3Url,
  lv4: lv4Url,
});

Assets.addBundle("ui", {
  spin: spinButtonUrl,
});

export async function loadAssets(onProgress: (progress: number) => void): Promise<GameAssets> {
  return Assets.loadBundle(["pictures", "ui"], onProgress);
}
