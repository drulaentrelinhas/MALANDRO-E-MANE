import { CHARACTERS } from "../data/sprites";
import type { Locale } from "../locales";
import type { CharacterId, LangCode } from "../types";
import { AudioButton, CoinChip, LangSwitch } from "./Controls";
import { PixelButton } from "./PixelButton";
import { PixelSprite } from "./PixelSprite";

interface HomeProps {
  t: Locale;
  lang: LangCode;
  onLang: (lang: LangCode) => void;
  muted: boolean;
  onToggleMute: () => void;
  coins: number;
  character: CharacterId;
  onCharacter: (id: CharacterId) => void;
  onStart: () => void;
}

const CHARACTER_IDS: CharacterId[] = ["male", "female"];

export function Home({
  t,
  lang,
  onLang,
  muted,
  onToggleMute,
  coins,
  character,
  onCharacter,
  onStart,
}: HomeProps) {
  return (
    <div className="mm-home">
      <header className="mm-topbar">
        <LangSwitch t={t} lang={lang} onChange={onLang} />
        <div className="mm-topbar-right">
          <CoinChip t={t} coins={coins} />
          <AudioButton t={t} muted={muted} onToggle={onToggleMute} />
        </div>
      </header>

      <div className="mm-logo-wrap">
        <h1 className="mm-logo" aria-label={t.title}>
          <span className="mm-logo-top" aria-hidden="true">
            {t.titleParts.top}
          </span>
          <span className="mm-logo-row" aria-hidden="true">
            <span className="mm-logo-joiner">{t.titleParts.joiner}</span>
            <span className="mm-logo-bottom">{t.titleParts.bottom}</span>
          </span>
        </h1>
        <p className="mm-byline">{t.byline}</p>
      </div>

      <section className="mm-pick" aria-labelledby="mm-pick-title">
        <h2 id="mm-pick-title" className="mm-pick-title">
          {t.home.chooseCharacter}
        </h2>
        <div className="mm-pick-row" role="radiogroup" aria-labelledby="mm-pick-title">
          {CHARACTER_IDS.map((id) => (
            <PixelButton
              key={id}
              className="mm-card"
              role="radio"
              aria-checked={character === id}
              onClick={() => onCharacter(id)}
            >
              <span className="mm-card-stage">
                <PixelSprite sprite={CHARACTERS[id]} className="mm-card-sprite" />
              </span>
              <span className="mm-card-name">{t.home[id]}</span>
            </PixelButton>
          ))}
        </div>
      </section>

      <div className="mm-actions">
        <PixelButton variant="arcade" onClick={onStart}>
          <span className="mm-arcade-main">{t.home.start}</span>
          <span className="mm-arcade-sub">{t.home.startAge}</span>
        </PixelButton>

        <div className="mm-soon-row">
          <PixelButton variant="soon" disabled>
            <span className="mm-soon-label">{t.home.shop}</span>
            <span className="mm-soon-tag">{t.common.soon}</span>
          </PixelButton>
          <PixelButton variant="soon" disabled>
            <span className="mm-soon-label">{t.home.achievements}</span>
            <span className="mm-soon-tag">{t.common.soon}</span>
          </PixelButton>
        </div>
      </div>
    </div>
  );
}
