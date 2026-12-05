import { stars } from "@/lib/stars";

/** Five plain stars, all filled. The look comes from the .zstars mask in tempo.css. */
export function Stars({ size }: { size?: "sm" | "lg" }) {
  return (
    <span className={["zstars", size ?? ""].join(" ").trim()} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

/** Stars filled to a rating, with half stars. */
export function RatingStars({ rating, size, label }: { rating: number; size?: "lg"; label?: string }) {
  return (
    <span className={["zstars rt", size ?? ""].join(" ").trim()} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      {stars(rating).map((fill, i) => (
        <i key={i} className={fill} />
      ))}
    </span>
  );
}
