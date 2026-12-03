import { ICONS } from "../data/sprites";
import { LANGS } from "../locales";
import type { Locale } from "../locales";
import type { LangCode } from "../types";
import { PixelButton } from "./PixelButton";
import { PixelSprite } from "./PixelSprite";

interface AudioButtonProps {
  t: Locale;
  muted: boolean;
  onToggle: () => void;
}

export function AudioButton({ t, muted, onToggle }: AudioButtonProps) {
  return (
    <PixelButton
      variant="icon"
      aria-pressed={muted}
      aria-label={muted ? t.common.audioOff : t.common.audioOn}
      title={muted ? t.common.audioOff : t.common.audioOn}
      onClick={onToggle}
    >
      <PixelSprite sprite={muted ? ICONS.soundOff : ICONS.soundOn} className="mm-ico" />
    </PixelButton>
  );
}

export function CoinChip({ t, coins }: { t: Locale; coins: number }) {
  return (
    <div className="mm-chip mm-chip-coin" title={t.common.coins}>
      <PixelSprite sprite={ICONS.coin} className="mm-ico" />
      <span className="sr-only">{t.common.coins}: </span>
      <span data-testid="coins">{coins}</span>
    </div>
  );
}

interface LangSwitchProps {
  t: Locale;
  lang: LangCode;
  onChange: (lang: LangCode) => void;
}

export function LangSwitch({ t, lang, onChange }: LangSwitchProps) {
  return (
    <div className="mm-lang" role="group" aria-label={t.common.language}>
      {LANGS.map((code) => (
        <PixelButton
          key={code}
          className="mm-lang-btn"
          aria-pressed={code === lang}
          onClick={() => onChange(code)}
        >
          {code.toUpperCase()}
        </PixelButton>
      ))}
    </div>
  );
}
