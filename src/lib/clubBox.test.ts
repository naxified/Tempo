import { describe, expect, it } from "vitest";
import { boxTotal, fillRest, slotList, trimTo } from "./clubBox";

describe("clubBox", () => {
  it("fills the rest of a box one flavor at a time", () => {
    const p = fillRest({ black: 3 }, 12);
    expect(boxTotal(p)).toBe(12);
    expect(p.black).toBe(5);
  });

  it("trims the last-picked flavors when the box shrinks", () => {
    const p = trimTo({ black: 10, oat: 10, half: 4 }, 12);
    expect(p).toEqual({ black: 10, oat: 2 });
  });

  it("lays cans out in lineup order", () => {
    expect(slotList({ oat: 1, black: 2 })).toEqual(["black", "black", "oat"]);
  });
});
