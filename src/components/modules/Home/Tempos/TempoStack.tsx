"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { Icon } from "@/components/shared/Icon";
import { FLAVORS, PACKS } from "@/data/flavors";
import { TEMPOS } from "@/data/tempos";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { money } from "@/lib/money";
import { isStatic } from "@/lib/motion";
import { flavorHref } from "@/lib/nav";

/** Three sticky tempo cards; each one shrinks and dims a little as the next slides over it. */
export function TempoStack() {
  const stack = useRef<HTMLDivElement>(null);

  // A card taller than the screen (phones) pins higher up, so its bottom and its cans can still be read.
  useEffect(() => {
    const el = stack.current;
    if (!el) return;
    const fit = () => {
      const H = window.innerHeight || 800;
      el.querySelectorAll<HTMLElement>(":scope > .zt-card").forEach((card) => {
        card.style.top = "";
        const slot = parseFloat(getComputedStyle(card).top) || 0;
        const room = H - card.offsetHeight - 12;
        if (room < slot) card.style.top = `${Math.round(room)}px`;
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  useScrollFrame(() => {
    const el = stack.current;
    if (!el || isStatic()) return;
    const H = window.innerHeight || 800;
    const cards = [...el.querySelectorAll<HTMLElement>(":scope > .zt-card")];
    cards.forEach((card, i) => {
      const inner = card.firstElementChild as HTMLElement;
      const next = cards[i + 1];
      if (!next) {
        inner.style.transform = "";
        inner.style.filter = "";
        return;
      }
      const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, 1 - (gap - 40) / (H * 0.7)));
      inner.style.transform = `scale(${(1 - t * 0.07).toFixed(4)})`;
      inner.style.filter = t > 0.002 ? `brightness(${(1 - t * 0.12).toFixed(3)})` : "";
    });
  });

  return (
    <section className="zt" id="tempo" aria-labelledby="zt-h">
      <div className="wrap">
        <div className="zhead">
          <div>
            <p className="zk">
              <span className="zk-dot" />
              Find your tempo
            </p>
            <h2 id="zt-h" className="zh2">
              How fast is <em>your day?</em>
            </h2>
          </div>
          <p className="zhead-p">Three caffeine levels, named like music. Pick the pace and we&apos;ll point you to the cans.</p>
        </div>
        <div className="zt-stack" ref={stack}>
          {TEMPOS.map((t, i) => (
            <article key={t.id} className="zt-card" style={{ "--i": i } as CSSProperties}>
              <div className="zt-in">
                <figure className="zt-ph">
                  <img src={t.img} alt={t.alt} loading="lazy" />
                  <figcaption>
                    <span className="zt-wave" style={{ "--wd": t.dur } as CSSProperties} />
                    {t.bpm}
                  </figcaption>
                </figure>
                <div className="zt-copy">
                  <p className="zt-n">0{i + 1} / 03</p>
                  <h3>{t.id}</h3>
                  <p className="zt-it">{t.it}</p>
                  <dl className="zt-spec">
                    <div>
                      <dt>Caffeine</dt>
                      <dd>{t.mg}</dd>
                    </div>
                    <div>
                      <dt>Feels like</dt>
                      <dd>{t.range}</dd>
                    </div>
                  </dl>
                  <p className="zt-for">{t.for}</p>
                  <div className="zt-cans">
                    {FLAVORS.filter((f) => f.tempo === t.id).map((f) => (
                      <Link key={f.id} className="zt-c" href={flavorHref(f.id)} style={{ "--st": f.sbg } as CSSProperties}>
                        <span className="zt-ci">
                          <img src={f.img.cut} alt="" />
                        </span>
                        <span>
                          <b>{f.name}</b>
                          <small>
                            {f.mg} mg · {money(PACKS[1].price)}
                          </small>
                        </span>
                        <Icon name="arrow" small />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
