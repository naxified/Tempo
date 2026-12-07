import { BEANS_BACK, BEANS_FRONT, DUO, type Bean } from "@/data/hero";
import { FLAVOR_BY_ID } from "@/data/flavors";
import type { CanPose } from "@/lib/heroLink";
import { clamp01, easeOut3, px } from "@/lib/motion";

const BEANS = [...BEANS_BACK, ...BEANS_FRONT];

/** Sizes and the elements the hero paints, measured once per stage size. */
export interface HeroLayout {
  W: number;
  H: number;
  phone: boolean;
  ch: number;
  cw: number;
  cx: number;
  fy: number;
  spL: number;
  spT: number;
  sp: HTMLElement;
  c1: HTMLElement;
  c2: HTMLElement;
  sh: HTMLElement;
  glow: HTMLElement;
  floor: HTMLElement;
  tags: HTMLElement | null;
  beans: { el: HTMLElement; b: Bean; w: number }[];
}

/**
 * Both cans stand on one floor line: right of the copy on desktop, above it on phones.
 * The splash photo is lined up so its empty centre sits under the cans.
 */
export function measureHero(stage: HTMLElement): HeroLayout {
  const q = <T extends HTMLElement>(s: string) => stage.querySelector<T>(s)!;
  const W = stage.offsetWidth;
  const H = stage.offsetHeight;
  const phone = W < 760;
  // On tablets the copy takes most of the width, so the cans stand smaller and further right.
  const tablet = !phone && W < 1100;
  // The cans line up with the page box (--box plus the side gutter), not the full window.
  const css = getComputedStyle(stage);
  const box = Math.min(W, (parseFloat(css.getPropertyValue("--box")) || W) + 2 * (parseFloat(css.getPropertyValue("--zg")) || 0));
  const ox = (W - box) / 2;
  const ch = phone ? Math.min(H * 0.34, W * 0.62) : tablet ? Math.min(H * 0.42, box * 0.27) : Math.min(H * 0.54, box * 0.33);
  const cw = (ch * 433) / 1000;
  const cx = phone ? W / 2 : ox + (tablet ? box * 0.76 : box * 0.645);
  // On tablets the floor stays clear of the bottom bar with the duo card.
  const fy = phone ? H * 0.5 : tablet ? Math.min(H * 0.85, H - 150) : H * 0.85;

  const S = FLAVOR_BY_ID[DUO[1]];
  const ih = phone ? H * 0.56 : H * 1.04;
  const iw = (ih * 16) / 9;
  const sp = q(".zs-splash");
  sp.style.width = px(iw);
  sp.style.height = px(ih);
  sp.style.transformOrigin = `${px(S.gx * iw)} ${px(S.fl * ih)}`;

  stage.querySelectorAll<HTMLElement>(".zs-c").forEach((el) => {
    el.style.width = px(cw);
    el.style.height = px(ch);
  });
  const sh = q(".zs-sh");
  sh.style.width = px(cw * 2.6);
  sh.style.height = px(cw * 0.34);

  const beans = [...stage.querySelectorAll<HTMLElement>(".zs-bean")].map((el, i) => {
    const b = BEANS[i];
    const w = b.s * ch * 0.2;
    el.style.width = px(w);
    return { el, b, w };
  });

  return {
    W,
    H,
    phone,
    ch,
    cw,
    cx,
    fy,
    spL: cx - S.gx * iw,
    spT: fy - S.fl * ih,
    sp,
    c1: q(".zs-c1"),
    c2: q(".zs-c2"),
    sh,
    glow: q(".zs-glow"),
    floor: q(".zs-floor"),
    tags: stage.querySelector(".zs-tags"),
    beans,
  };
}

/**
 * p = 0 at rest: a calm first view, a faint low splash at the cans' feet and one bean in the air.
 * p = 1 after about one screen of scroll: the splash has risen to full size and the beans fly out.
 * `idle` is seconds spent on screen, for a slow sway while you wait. Returns the front can's pose.
 */
export function paintHero(p: number, c: HeroLayout, idle: number): CanPose {
  const e = easeOut3(p);
  const t = idle;
  const { ch, cw } = c;

  const ss = 0.44 + 0.62 * e + Math.sin(t * 0.8) * 0.006;
  c.sp.style.transform = `translate3d(${px(c.spL)},${px(c.spT)},0) scale(${ss.toFixed(4)})`;
  c.sp.style.opacity = (0.42 + 0.58 * e).toFixed(3);
  c.glow.style.opacity = (1 - e * 0.4).toFixed(3);
  c.floor.style.opacity = (1 - e * 0.55).toFixed(3);

  // Cans lift and fan out a little, with a slow sway at rest.
  const sw = Math.sin(t * 1.05);
  const bob = Math.sin(t * 1.3) * ch * 0.006;
  const x1 = c.cx - cw * 0.53 - e * cw * 0.1;
  const x2 = c.cx + cw * 0.5 + e * cw * 0.12;
  const y1 = c.fy - ch - e * ch * 0.05 + bob;
  const a1 = -3 - e * 3.5 + sw * 0.6;
  c.c1.style.transform = `translate3d(${px(x1 - cw / 2)},${px(y1)},0) rotate(${a1.toFixed(2)}deg)`;
  const y2 = c.fy - ch * 1.02 - e * ch * 0.07 - bob * 0.7;
  c.c2.style.transform = `translate3d(${px(x2 - cw / 2)},${px(y2)},0) rotate(${(4 + e * 4 - sw * 0.5).toFixed(2)}deg) scale(.95)`;
  c.sh.style.transform = `translate3d(${px(c.cx - cw * 1.3)},${px(c.fy - cw * 0.17)},0) scale(${(1 + e * 0.12).toFixed(3)},1)`;
  c.sh.style.opacity = (1 - e * 0.45).toFixed(3);

  // A few beans hang in the air at rest; the rest burst out with the splash.
  const ax = c.cx;
  const ay = c.fy - ch * 0.5;
  c.beans.forEach(({ el, b, w }, i) => {
    const k = b.front ? 0.8 + 0.5 * e : 0.62 + 0.55 * e;
    const x = ax + b.x * ch * k + Math.sin(t * 0.7 + i * 1.3) * ch * 0.012;
    const y = ay + b.y * ch * k - e * ch * 0.06 + Math.cos(t * 0.6 + i * 1.7) * ch * 0.016;
    const rot = b.r + e * b.sp + Math.sin(t * 0.5 + i) * 8;
    const sc = 1 + e * (b.front ? 0.3 : 0.1);
    const o = b.rest ? 1 : clamp01((p - (b.front ? 0.08 : 0.03)) / 0.25);
    el.style.opacity = o.toFixed(3);
    el.style.visibility = o < 0.01 ? "hidden" : "visible";
    el.style.transform = `translate3d(${px(x - w / 2)},${px(y - w / 2)},0) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
  });

  // The spec tags sit just right of the cans.
  if (c.tags && !c.phone) c.tags.style.transform = `translate3d(${px(x2 + cw * 0.68)},${px(c.fy - ch * 0.86 - e * ch * 0.06)},0)`;

  return { bx: x1, by: y1 + ch, w: cw, h: ch, a: a1 };
}
