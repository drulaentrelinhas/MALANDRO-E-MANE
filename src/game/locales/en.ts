import type { Locale } from "./pt";

const en: Locale = {
  code: "en",
  title: "Slick & Sucker",
  titleParts: { top: "Slick", joiner: "&", bottom: "Sucker" },
  byline: "by Portal Entrelinhas",
  splash: {
    brand: "Portal Entrelinhas",
    loading: "Loading",
  },
  common: {
    language: "Language",
    audioOn: "Audio on",
    audioOff: "Audio muted",
    coins: "Permanent coins",
    soon: "Coming soon",
    menu: "Menu",
  },
  home: {
    chooseCharacter: "Choose your character",
    male: "Male",
    female: "Female",
    start: "Start life",
    startAge: "(age 18)",
    shop: "Prepare Life (Shop)",
    achievements: "Achievement Wall",
    module: "Module 1",
  },
  hud: {
    age: (years) => `${years} years`,
    day: (day, total) => `Day ${day} / ${total}`,
    month: (month, total) => `Month ${month} / ${total}`,
    money: (amount) => `$ ${amount.toLocaleString("en-US")}`,
    balance: "Bank balance",
    vulnerability: "Vulnerability indicators",
  },
  stats: {
    energy: "Energy",
    emotional: "Emotional",
    calm: "Calm",
    shield: "Shield",
  },
  scene: {
    title: "Scene",
    note: "Reserved for Module 2",
    advance: "Advance 1 Day",
  },
};

export default en;
