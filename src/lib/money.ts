/** "$19" for whole dollars, "$16.15" otherwise. */
export function money(n: number): string {
  return "$" + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, "");
}

/** Always two decimals: "$19.00". Used for cart lines and totals. */
export function money2(n: number): string {
  return "$" + (Math.round(n * 100) / 100).toFixed(2);
}
