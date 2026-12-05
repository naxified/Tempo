export type StarFill = "on" | "half" | "";

/** Five stars for a rating, rounded to the nearest half star. */
export function stars(rating: number): StarFill[] {
  return [1, 2, 3, 4, 5].map((i) => (rating >= i - 0.25 ? "on" : rating >= i - 0.75 ? "half" : ""));
}
