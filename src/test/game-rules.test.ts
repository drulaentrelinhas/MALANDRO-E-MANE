import { describe, expect, it } from "vitest";
import { CHARACTERS, ICONS } from "../game/data/sprites";
import { METER_ICONS } from "../game/data/meters";
import { advanceDay, newLife, statLevel } from "../game/utils/life";

describe("indicator colors", () => {
  it("is green above 60%", () => {
    expect(statLevel(100)).toBe("green");
    expect(statLevel(61)).toBe("green");
  });
  it("is yellow from 30% to 60%", () => {
    expect(statLevel(60)).toBe("yellow");
    expect(statLevel(30)).toBe("yellow");
  });
  it("is red below 30%", () => {
    expect(statLevel(29)).toBe("red");
    expect(statLevel(0)).toBe("red");
  });
});

describe("a new life", () => {
  it("starts at 18 years, day 1, R$ 0, with shield at 20% and the rest at 100%", () => {
    expect(newLife()).toEqual({
      age: 18,
      month: 1,
      day: 1,
      balance: 0,
      stats: { energy: 100, emotional: 100, calm: 100, shield: 20 },
    });
  });
});

describe("advancing a day", () => {
  const still = () => 0.6; // delta 0

  it("counts days from 1 to 30", () => {
    let life = newLife();
    for (let i = 0; i < 29; i++) life = advanceDay(life, still);
    expect(life.day).toBe(30);
    expect(life.month).toBe(1);
  });

  it("goes back to day 1 and moves to the next month after day 30", () => {
    const life = advanceDay({ ...newLife(), day: 30 }, still);
    expect(life.day).toBe(1);
    expect(life.month).toBe(2);
    expect(life.age).toBe(18);
  });

  it("adds a year of age after twelve months", () => {
    const life = advanceDay({ ...newLife(), day: 30, month: 12 }, still);
    expect(life).toMatchObject({ day: 1, month: 1, age: 19 });
  });

  it("keeps indicators between 0 and 100 and changes them only slightly", () => {
    const up = advanceDay(newLife(), () => 1);
    expect(up.stats.energy).toBe(100);
    expect(up.stats.shield).toBe(28);
    const down = advanceDay({ ...newLife(), stats: { energy: 5, emotional: 100, calm: 100, shield: 20 } }, () => 0);
    expect(down.stats.energy).toBe(0);
    expect(down.stats.emotional).toBe(88);
  });
});

describe("pixel art grids", () => {
  it("has rows of equal width in every sprite", () => {
    const grids = [
      ...Object.values(CHARACTERS).map((s) => s.rows),
      ...Object.values(ICONS).map((s) => s.rows),
      ...Object.values(METER_ICONS),
    ];
    for (const rows of grids) {
      const width = rows[0]?.length;
      expect(rows.every((row) => row.length === width)).toBe(true);
    }
  });
});
