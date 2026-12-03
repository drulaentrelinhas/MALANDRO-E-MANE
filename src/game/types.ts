export type LangCode = "pt" | "es" | "en";
export type CharacterId = "male" | "female";
export type ScreenId = "splash" | "home" | "play";
export type StatId = "energy" | "emotional" | "calm" | "shield";
export type StatLevel = "green" | "yellow" | "red";
export type Stats = Record<StatId, number>;

export interface LifeState {
  age: number;
  month: number;
  day: number;
  balance: number;
  stats: Stats;
}
