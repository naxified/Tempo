"use client";

import type { CSSProperties } from "react";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { Icon } from "@/components/shared/Icon";
import { RatingStars } from "@/components/shared/Stars";
import { PRODUCT_REVIEWS, RATING_BARS } from "@/data/product";
import type { Flavor } from "@/types/flavor.types";

/** Score, star spread and three sample reviews for the flavor. */
export function FlavorReviews({ flavor: f }: { flavor: Flavor }) {
  const { say } = useStore();
  const count = f.reviews.toLocaleString("en-US");
  return (
    <section className="xr" id="reviews" aria-labelledby="xr-h">
      <div className="wrap xr-grid">
        <div className="xr-sum rv">
          <p className="zk">
            <span className="zk-dot" />
            Reviews
          </p>
          <h2 id="xr-h" className="xr-score">
            {f.rating.toFixed(1)}
            <small>/5</small>
          </h2>
          <RatingStars rating={f.rating} size="lg" />
          <p>
            Based on {count} reviews of {f.name}
          </p>
          <div className="xr-bars">
            {RATING_BARS.map((b) => (
              <div key={b.n}>
                <span>{b.n} stars</span>
                <i>
                  <b style={{ transform: `scaleX(${(b.w / 100).toFixed(3)})` }} />
                </i>
                <span>{b.w}%</span>
              </div>
            ))}
          </div>
          <button className="zb zb-ghost" onClick={() => say("Reviews open once your first order arrives")}>
            Write a review
          </button>
        </div>
        <div className="xr-list">
          {PRODUCT_REVIEWS.map((r, i) => (
            <article key={r.name} className="xr-c rv" style={{ "--d": `${i * 0.06}s` } as CSSProperties}>
              <div className="xr-top">
                <RatingStars rating={r.score} label={`${r.score} out of 5 stars`} />
                <span>{r.date}</span>
              </div>
              <h3>{r.title}</h3>
              <p>{r.text.replaceAll("{name}", f.name)}</p>
              <div className="xr-by">
                <span className="xr-av" style={{ "--c": f.sbg } as CSSProperties}>
                  {r.name.charAt(0)}
                </span>
                <b>{r.name}</b>
                <span className="xr-ver">
                  <Icon name="check" small />
                  Verified buyer
                </span>
                <span className="xr-meta">{r.meta}</span>
              </div>
            </article>
          ))}
          <p className="zsample">Sample reviews written for this design concept.</p>
        </div>
      </div>
    </section>
  );
}
