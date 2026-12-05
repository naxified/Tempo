import { FLAVORS, FLAVOR_BY_ID } from "@/data/flavors";
import { mixHex } from "@/lib/color";
import { clamp01, px } from "@/lib/motion";
import type { FlavorId } from "@/types/flavor.types";

/** The stage's size and how the 16:9 splash and the can box sit inside it. */
export interface StageLayout {
  W: number;
  H: number;
  iw: number;
  ih: number;
  sx: number;
  sy: number;
  cw: number;
  ch: number;
  box: HTMLElement;
  imgs: HTMLElement[];
  key: string;
}

/** The splash covers the stage; the can is sized so its body fills the gap left in the photo. */
export function measureStage(st: HTMLElement): StageLayout {
  const W = st.offsetWidth;
  const H = st.offsetHeight;
  let ih = H;
  let iw = (ih * 16) / 9;
  if (iw < W) {
    iw = W;
    ih = (iw * 9) / 16;
  }
  const vis = ih * (W < 600 ? 0.62 : 0.58);
  const ch = (vis * 1142) / 983;
  const cw = (ch * 495) / 1142;
  const shots = st.querySelector<HTMLElement>(".xp-shots")!;
  const box = st.querySelector<HTMLElement>(".xp-can")!;
  shots.style.width = px(iw);
  shots.style.height = px(ih);
  shots.style.transform = `translate3d(${px((W - iw) / 2)},${px((H - ih) / 2)},0)`;
  box.style.width = px(cw);
  box.style.height = px(ch);
  return { W, H, iw, ih, sx: (W - iw) / 2, sy: (H - ih) / 2, cw, ch, box, imgs: [...shots.querySelectorAll<HTMLElement>(".xp-shot")], key: "" };
}

/**
 * Cross-fades the splash shots from flavor a to b (t from 0 to 1), slides the can to the new gap
 * with a small hop, and blends the section colour.
 */
export function placeStage(L: StageLayout, a: FlavorId, b: FlavorId, t: number, top: HTMLElement | null) {
  const key = a + b + t.toFixed(3);
  if (key === L.key) return;
  L.key = key;
  const A = FLAVOR_BY_ID[a];
  const B = FLAVOR_BY_ID[b];
  const lift = Math.sin(t * Math.PI);

  L.imgs.forEach((el, i) => {
    const id = FLAVORS[i].id;
    let o = 0;
    let sc = 1;
    if (id === b && a === b) o = 1;
    else if (id === b) {
      o = clamp01(t * 1.6 - 0.25);
      sc = 0.92 + 0.08 * t;
    } else if (id === a) {
      o = 1 - clamp01(t * 1.6 - 0.15);
      sc = 1 + 0.12 * t;
    }
    el.style.opacity = o.toFixed(3);
    el.style.transform = `scale(${sc.toFixed(4)})`;
  });

  if (top) top.style.backgroundColor = a === b ? A.sbg : mixHex(A.sbg, B.sbg, t);
  const gx = A.gx + (B.gx - A.gx) * t;
  const fl = A.fl + (B.fl - A.fl) * t;
  const x = L.sx + gx * L.iw - L.cw / 2;
  const y = L.sy + fl * L.ih - L.ch * (1077 / 1142) - lift * 24;
  L.box.style.transform = `translate3d(${px(x)},${px(y)},0) scale(${(1 + lift * 0.03).toFixed(4)})`;
}
