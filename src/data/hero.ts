import type { FlavorId } from "@/types/flavor.types";

/** The two cans in the hero: the flagship and the bestseller. */
export const DUO: [FlavorId, FlavorId] = ["black", "cacao"];

export interface Bean {
  src: string;
  /** Position from the cans' centre, in can heights. */
  x: number;
  y: number;
  /** Size, as a share of a fifth of the can height. */
  s: number;
  /** Resting angle and how far it spins as the splash rises. */
  r: number;
  sp: number;
  /** Visible before any scroll. */
  rest?: boolean;
  /** In front of the cans, larger and closer. */
  front?: boolean;
}

const bean = (n: number) => `/images/beans/bean-${n}.webp`;

/** Coffee bean cut-outs behind the cans. */
export const BEANS_BACK: Bean[] = [
  { src: bean(1), x: -1.1, y: -0.45, s: 0.5, r: -20, sp: 110 },
  { src: bean(2), x: 1.2, y: -0.7, s: 0.46, r: 40, sp: -140, rest: true },
  { src: bean(3), x: -0.95, y: 0.22, s: 0.42, r: 70, sp: 80 },
  { src: bean(4), x: 1.35, y: 0.08, s: 0.55, r: -35, sp: 150 },
  { src: bean(5), x: -0.55, y: -1.02, s: 0.38, r: 15, sp: -90 },
  { src: bean(6), x: 0.5, y: -1.1, s: 0.4, r: -60, sp: 120 },
];

/** Beans that fly past in front of the cans. */
export const BEANS_FRONT: Bean[] = [
  { src: bean(7), x: -0.4, y: -1.3, s: 0.8, r: 25, sp: -70, front: true },
  { src: bean(8), x: 1.7, y: 0.32, s: 1.05, r: -40, sp: 90, front: true },
  { src: bean(9), x: 1.45, y: -1.05, s: 0.72, r: 10, sp: -110, front: true },
];

/** A 640px copy from the image optimizer: plenty for a zoomed 40px avatar, a fraction of the full photo's weight. */
const small = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=640&q=75`;

/** Faces in the trust row, each cropped into its circle by zoom and focus point. */
export const DRINKERS = [
  { src: small("/images/people/drinker-1.jpg"), z: 2.9, fx: 0.5, fy: 0.42, ar: 0.5625 },
  { src: small("/images/people/drinker-2.jpg"), z: 5.2, fx: 0.577, fy: 0.482, ar: 1.5 },
  { src: small("/images/people/drinker-3.jpg"), z: 5.6, fx: 0.66, fy: 0.37, ar: 0.6665 },
  { src: small("/images/people/drinker-4.jpg"), z: 3.6, fx: 0.47, fy: 0.27, ar: 1.5 },
];
