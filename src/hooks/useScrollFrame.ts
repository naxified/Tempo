"use client";

import { useEffect, useRef } from "react";

/**
 * Runs `frame` on the next animation frame after every scroll or resize.
 * When `frame` returns true it runs again on the following frame, for scenes that keep
 * easing or idling after the scroll stops.
 */
export function useScrollFrame(frame: (now: number) => boolean | void) {
  const cb = useRef(frame);
  useEffect(() => {
    cb.current = frame;
  });

  useEffect(() => {
    let raf = 0;
    const run = (now: number) => {
      raf = 0;
      if (cb.current(now)) kick();
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);
}
