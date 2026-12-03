import type { LangCode } from "../types";
import en from "./en";
import es from "./es";
import pt, { type Locale } from "./pt";

export type { Locale };

export const LANGS: LangCode[] = ["pt", "es", "en"];
export const DEFAULT_LANG: LangCode = "pt";

export const locales: Record<LangCode, Locale> = { pt, es, en };
