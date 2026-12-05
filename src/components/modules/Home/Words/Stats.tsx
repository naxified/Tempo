"use client";

import { useEffect, useRef, useState } from "react";
import { easeOut3 } from "@/lib/motion";

const STATS = [
  { n: 18, unit: "h", label: "Steeped in cold, filtered water" },
  { n: 100, unit: "%", label: "Arabica from two partner co-ops" },
  { n: 0, unit: "g", label: "Added sugar in Black and Half Note" },
  { n: 9, unit: "mo", label: "Fresh without preservatives" },
];

/** Four numbers that count up once when they come into view. */
export function Stats() {
  const box = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setP(1);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 1600);
          setP(easeOut3(k));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="zw-stats" ref={box}>
      {STATS.map((s) => (
        <div key={s.label}>
          <b>
            {Math.round(s.n * p)}
            <i>{s.unit}</i>
          </b>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
