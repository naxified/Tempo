/** Small maths for the scroll-driven scenes. */

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Fast start, soft landing. */
export const easeOut3 = (t: number) => 1 - Math.pow(1 - t, 3);

/** Soft start and soft landing. */
export const easeInOut3 = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const px = (v: number) => `${v.toFixed(1)}px`;

/**
 * Scenes stay still when the visitor asks for less motion, and on very tall windows
 * (design boards), where the pinned scenes would be shorter than the screen.
 */
export function isStatic(): boolean {
  if (typeof window === "undefined") return true;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduced || window.innerHeight > 1400;
}
