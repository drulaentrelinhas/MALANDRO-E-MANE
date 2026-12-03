import type { LifeState, StatId, StatLevel } from "../types";

export const DAYS_PER_MONTH = 30;
export const MONTHS_PER_YEAR = 12;
export const START_AGE = 18;
export const STAT_IDS: StatId[] = ["energy", "emotional", "calm", "shield"];

export function newLife(): LifeState {
  return {
    age: START_AGE,
    month: 1,
    day: 1,
    balance: 0,
    stats: { energy: 100, emotional: 100, calm: 100, shield: 20 },
  };
}

/** Green above 60%, yellow from 30% to 60%, red below 30%. */
export function statLevel(percent: number): StatLevel {
  if (percent > 60) return "green";
  if (percent >= 30) return "yellow";
  return "red";
}

const clamp = (value: number) => Math.max(0, Math.min(100, value));

/**
 * Test-only day step for Module 1: moves the calendar forward and nudges each
 * indicator a little so the fill and colors can be checked.
 */
export function advanceDay(life: LifeState, rng: () => number = Math.random): LifeState {
  let { age, month, day } = life;
  if (day < DAYS_PER_MONTH) {
    day += 1;
  } else {
    day = 1;
    month += 1;
    if (month > MONTHS_PER_YEAR) {
      month = 1;
      age += 1;
    }
  }

  const stats = { ...life.stats };
  for (const id of STAT_IDS) {
    const delta = Math.round(rng() * 20) - 12; // -12 .. +8
    stats[id] = clamp(stats[id] + delta);
  }

  return { ...life, age, month, day, stats };
}
