import type { CharacterId } from "../types";

export interface Sprite {
  rows: string[];
  palette: Record<string, string>;
}

const INK = "#1a1426";

const BODY = {
  K: INK,
  S: "#f2c29b",
  s: "#d79f78",
  E: INK,
  M: "#b5524a",
};

export const CHARACTERS: Record<CharacterId, Sprite> = {
  male: {
    palette: {
      ...BODY,
      H: "#5b3a29",
      h: "#84583c",
      T: "#2fa8a0",
      t: "#1f7d7a",
      P: "#3f4f96",
      p: "#2b3668",
      B: "#e8e2d0",
    },
    rows: [
      "....KKKKKKKK....",
      "...KHHHhhHHHK...",
      "..KHHhhHHHHHHK..",
      "..KHHHHHHHHHHK..",
      "..KHSSSSSSSSHK..",
      "..KSSESSSSESSK..",
      "..KSSESSSSESsK..",
      "..KSSSSSSSSSsK..",
      "...KSSSMMSSsK...",
      "....KKSSSSKK....",
      "...KTTKssKTTK...",
      "..KTTTTTTTTTtK..",
      ".KSKTTTTTTTtKSK.",
      ".KSKTTTTTTTtKSK.",
      ".KSKTTTTTTttKsK.",
      "..KKPPPPPPPpKK..",
      "...KPPPKKPPpK...",
      "...KPPpKKPPpK...",
      "...KBBBKKBBBK...",
      "...KKKKKKKKKK...",
    ],
  },
  female: {
    palette: {
      ...BODY,
      H: "#b8452f",
      h: "#e2733f",
      T: "#d6478f",
      t: "#a82f6e",
      B: "#f4d35e",
    },
    rows: [
      "....KKKKKKKK....",
      "...KHHhhHHHHK...",
      "..KHHhhHHHHHHK..",
      ".KHHHHHHHHHHHHK.",
      ".KHHSSSSSSSSHHK.",
      ".KHSSESSSSESSHK.",
      ".KHSSESSSSESSHK.",
      ".KHSSSSSSSSSsHK.",
      ".KHHSSSMMSSsHHK.",
      ".KHHKKSSSSKKHHK.",
      ".KHKTTKssKTTKHK.",
      "..KTTTTTTTTTtK..",
      ".KSKTTTTTTTtKSK.",
      ".KSKKTTTTTtKKSK.",
      ".KSKTTTTTTTtKsK.",
      "..KKTTTTTTTtKK..",
      "...KTTTTTTttK...",
      "...KSSKKKKSSK...",
      "...KBBK..KBBK...",
      "...KKKK..KKKK...",
    ],
  },
};

const UI = {
  K: INK,
  Y: "#f5c542",
  y: "#c98a1b",
  W: "#fff6dc",
  R: "#e0483e",
  G: "#4fb562",
  g: "#2f8a45",
  O: "#ff9d2e",
  P: "#f08fb4",
  C: "#b9794d",
  F: "#f3ead2",
};

export const ICONS = {
  coin: {
    palette: UI,
    rows: [
      "..KKKK..",
      ".KYYYyK.",
      "KYWYYYyK",
      "KYWYYYyK",
      "KYYYYYyK",
      "KYYYYyyK",
      ".KyyyyK.",
      "..KKKK..",
    ],
  },
  calendar: {
    palette: UI,
    rows: [
      ".K....K.",
      "KRRRRRRK",
      "KRRRRRRK",
      "KWWWWWWK",
      "KWKWKWWK",
      "KWWWWWWK",
      "KWKWKWWK",
      "KKKKKKKK",
    ],
  },
  cash: {
    palette: UI,
    rows: [
      "........",
      "KKKKKKKK",
      "KGGGGGGK",
      "KGgWWgGK",
      "KGgWWgGK",
      "KGGGGGGK",
      "KKKKKKKK",
      "........",
    ],
  },
  cake: {
    palette: UI,
    rows: [
      "...O....",
      "...W....",
      ".KKKKKK.",
      "KPPPPPPK",
      "KWPWPWPK",
      "KCCCCCCK",
      "KCCCCCCK",
      "KKKKKKKK",
    ],
  },
  soundOn: {
    palette: UI,
    rows: [
      "...F..F.",
      "..FF...F",
      "FFFF.F.F",
      "FFFF.F.F",
      "FFFF.F.F",
      "FFFF.F.F",
      "..FF...F",
      "...F..F.",
    ],
  },
  soundOff: {
    palette: UI,
    rows: [
      "...F....",
      "..FF....",
      "FFFF.R.R",
      "FFFF..R.",
      "FFFF..R.",
      "FFFF.R.R",
      "..FF....",
      "...F....",
    ],
  },
} satisfies Record<string, Sprite>;
