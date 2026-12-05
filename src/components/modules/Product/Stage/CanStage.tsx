"use client";

import { useRef, type RefObject } from "react";
import { Icon } from "@/components/shared/Icon";
import { BIG_WORD, FLAVORS } from "@/data/flavors";
import { MEDIA } from "@/data/media";
import type { Flavor } from "@/types/flavor.types";
import { useCanSpin } from "./useCanSpin";

/** The four views under the stage: the live can, then three photos. */
export function galleryOf(f: Flavor) {
  return [
    { img: f.img.cut, alt: `Tempo ${f.name} can, live 3D view`, label: "360 degree view", short: "360°" },
    { img: f.img.color, alt: `Tempo ${f.name} can on a colour background`, label: "Can on colour", short: "Colour" },
    { img: f.img.four, alt: `Four cans of Tempo ${f.name}`, label: "Four-pack", short: "4-pack" },
    { img: MEDIA.lineup, alt: "All six Tempo flavors in a row", label: "The full lineup", short: "Lineup" },
  ];
}

/** The can on its splash, with a giant flavor word behind it and photo thumbs below. */
export function CanStage({ flavor: f, view, onView, top }: { flavor: Flavor; view: number; onView: (i: number) => void; top: RefObject<HTMLElement | null> }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useCanSpin({ stage, canvas, top }, f.id, view > 0);

  const views = galleryOf(f);
  const main = views[view];

  return (
    <div className="xp-left">
      <div
        className={`xp-stage ${view > 0 ? "photo" : ""}`}
        ref={stage}
        tabIndex={view > 0 ? -1 : 0}
        aria-label={view > 0 ? undefined : `Tempo ${f.name} can. Use the arrow keys to turn it.`}
      >
        <div className="xp-shots" aria-hidden="true">
          {FLAVORS.map((x) => (
            <img key={x.id} className="xp-shot" src={x.img.splash} alt="" style={{ opacity: x.id === f.id ? 1 : 0 }} />
          ))}
        </div>
        <div className="xp-words" aria-hidden="true">
          <span className="xp-word" key={`w${f.id}`}>
            {BIG_WORD[f.id]}
          </span>
        </div>
        <div className="xp-can" aria-hidden="true">
          <span className="xp-shadow" />
          <img className="zs-fb" src={f.img.cut} alt="" />
          <canvas className="zs-gl" ref={canvas} />
        </div>
        {view > 0 && <img className="xp-photo" key={`g${f.id}-${view}`} src={main.img} alt={main.alt} />}
        <span className="xp-badge">
          {f.tempo} · {f.mg} mg
        </span>
        <span className="xp-hint" aria-hidden="true">
          <Icon name="back" small />
          Drag to turn the can
          <Icon name="arrow" small />
        </span>
      </div>
      <div className="xp-thumbs" role="tablist" aria-label="Product views">
        {views.map((m, i) => (
          <button
            key={m.label}
            className={["xp-th", i === view ? "on" : "", i === 0 ? "cut" : ""].join(" ").trim()}
            role="tab"
            aria-selected={i === view}
            aria-label={m.label}
            onClick={() => onView(i)}
          >
            <img src={m.img} alt="" />
            <span>{m.short}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
