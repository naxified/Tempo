"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { MEDIA } from "@/data/media";

/** Shots cut together inside the letters: films of the brew and stills of the cans. */
const SHOTS = [
  { video: MEDIA.macro, poster: MEDIA.macroPoster },
  { img: "/images/splash/black.jpg" },
  { img: MEDIA.icedMilkPour },
  { img: "/images/splash/vanilla.jpg" },
  { video: MEDIA.milk, poster: MEDIA.milkPoster },
  { img: "/images/splash/cacao.jpg" },
  { img: MEDIA.beansDark },
  { img: MEDIA.lineup },
] as const;

/** The giant TEMPO word as a window: a coffee and can montage plays inside the letterforms. */
export function FooterWord() {
  const box = useRef<HTMLDivElement>(null);

  // Films only load and play while the word is on screen.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const films = [...el.querySelectorAll("video")];
    const io = new IntersectionObserver(([e]) => {
      el.classList.toggle("on", e.isIntersecting);
      films.forEach((v) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="ftr-word ftr-reel" ref={box} aria-hidden="true">
      <div className="ftr-shots" style={{ "--n": SHOTS.length } as CSSProperties}>
        {SHOTS.map((s, i) =>
          "video" in s ? (
            <video key={i} style={{ "--k": i } as CSSProperties} src={s.video} poster={s.poster} muted loop playsInline preload="none" />
          ) : (
            <img key={i} style={{ "--k": i } as CSSProperties} src={s.img} alt="" loading="lazy" />
          ),
        )}
      </div>
      <span className="ftr-cut">TEMPO</span>
    </div>
  );
}
