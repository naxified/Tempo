"use client";

import { useEffect, useRef } from "react";
import { MEDIA } from "@/data/media";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { clamp01, easeOut3, isStatic } from "@/lib/motion";

const STEPS = [
  { n: "01", b: "Grind coarse", p: "Medium-roast arabica from two partner co-ops in Brazil and Colombia." },
  { n: "02", b: "Steep cold", p: "Filtered water at 40°F for a full 18 hours. Heat would pull out bitterness." },
  { n: "03", b: "Can the same day", p: "Filtered twice, flushed with nitrogen and sealed. No preservatives." },
];

/** "18:00" from a number of hours. */
function clock(hours: number): string {
  const hh = Math.floor(hours);
  const mm = Math.floor((hours - hh) * 60);
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

/** The film grows from a card to full bleed while a clock counts up to 18 hours and the steps rise in. */
export function Method() {
  const section = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  // The film only downloads and plays once the section is close to the screen.
  useEffect(() => {
    const v = film.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { rootMargin: "300px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useScrollFrame(() => {
    const sec = section.current;
    if (!sec || isStatic()) return;
    const H = window.innerHeight || 800;
    const r = sec.getBoundingClientRect();
    if (r.bottom < -50 || r.top > H + 50) return;

    const run = Math.max(1, sec.offsetHeight - H);
    const p = clamp01(-r.top / run);
    const film = sec.querySelector<HTMLElement>(".zm-film")!;
    const top = sec.querySelector<HTMLElement>(".zm-top")!;
    const time = sec.querySelector<HTMLElement>(".zm-time")!;
    const dial = sec.querySelector<HTMLElement>(".zm-clock")!;

    const g = easeOut3(clamp01(p / 0.4));
    film.style.transform = `translate3d(0,${((1 - g) * H * 0.16).toFixed(1)}px,0) scale(${(0.56 + 0.44 * g).toFixed(4)})`;
    top.style.opacity = (1 - clamp01((p - 0.18) / 0.2)).toFixed(3);
    top.style.transform = `translate3d(0,${(-g * 40).toFixed(1)}px,0)`;

    const txt = clock(clamp01((p - 0.35) / 0.55) * 18);
    if (time.textContent !== txt) time.textContent = txt;
    dial.style.opacity = clamp01((p - 0.3) / 0.12).toFixed(3);

    sec.querySelectorAll<HTMLElement>(".zm-steps li").forEach((el, i) => {
      const t = easeOut3(clamp01((p - 0.4 - i * 0.16) / 0.14));
      el.style.opacity = (0.001 + t).toFixed(3);
      el.style.transform = `translate3d(0,${((1 - t) * 26).toFixed(1)}px,0)`;
    });
  });

  return (
    <section className="zm" id="made" ref={section} aria-labelledby="zm-h">
      <div className="zm-stage">
        <div className="zm-top wrap">
          <p className="zk">
            <span className="zk-dot" />
            The 18-hour method
          </p>
          <h2 id="zm-h" className="zh2">
            Eighteen hours. <em>Zero heat.</em>
          </h2>
        </div>
        <div className="zm-film">
          <video ref={film} src={MEDIA.macro} poster={MEDIA.macroPoster} aria-hidden="true" muted loop playsInline preload="none" />
          <span className="zm-shade" />
          <div className="zm-clock">
            <span className="zk">Steep time</span>
            <b className="zm-time">18:00</b>
            <span className="zm-unit">hours in cold water</span>
          </div>
          <ol className="zm-steps">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span>{s.n}</span>
                <b>{s.b}</b>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
