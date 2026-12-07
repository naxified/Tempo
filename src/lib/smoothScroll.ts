import type Lenis from "lenis";

/** The page's Lenis instance, while smooth scrolling is on. */
let current: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  current = lenis;
}

export function getLenis(): Lenis | null {
  return current;
}

/** Glide to a page offset; falls back to the browser when smooth scrolling is off. */
export function scrollToY(top: number, smooth = true) {
  if (current) current.scrollTo(top, { immediate: !smooth, force: true });
  else window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
}
