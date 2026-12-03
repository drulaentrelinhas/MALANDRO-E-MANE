import { METER_ICONS } from "../data/meters";
import { ICONS } from "../data/sprites";
import type { Locale } from "../locales";
import type { LifeState } from "../types";
import { DAYS_PER_MONTH, MONTHS_PER_YEAR, STAT_IDS, statLevel } from "../utils/life";
import { AudioButton, CoinChip } from "./Controls";
import { MeterIcon } from "./MeterIcon";
import { PixelButton } from "./PixelButton";
import { PixelSprite } from "./PixelSprite";

interface GameScreenProps {
  t: Locale;
  life: LifeState;
  coins: number;
  muted: boolean;
  onToggleMute: () => void;
  onAdvance: () => void;
  onMenu: () => void;
}

export function GameScreen({
  t,
  life,
  coins,
  muted,
  onToggleMute,
  onAdvance,
  onMenu,
}: GameScreenProps) {
  return (
    <div className="mm-play">
      <h1 className="sr-only">{t.title}</h1>

      <header className="mm-hud">
        <div className="mm-hud-life mm-box">
          <div className="mm-chip" data-testid="age">
            <PixelSprite sprite={ICONS.cake} className="mm-ico" />
            <span>{t.hud.age(life.age)}</span>
          </div>
          <div className="mm-chip" data-testid="day">
            <PixelSprite sprite={ICONS.calendar} className="mm-ico" />
            <span>{t.hud.day(life.day, DAYS_PER_MONTH)}</span>
          </div>
          <div className="mm-chip" data-testid="balance" title={t.hud.balance}>
            <PixelSprite sprite={ICONS.cash} className="mm-ico" />
            <span>{t.hud.money(life.balance)}</span>
          </div>
          <CoinChip t={t} coins={coins} />
          <AudioButton t={t} muted={muted} onToggle={onToggleMute} />
        </div>

        <div className="mm-hud-stats mm-box" role="group" aria-label={t.hud.vulnerability}>
          {STAT_IDS.map((id) => {
            const percent = life.stats[id];
            return (
              <div
                key={id}
                className="mm-meter"
                data-level={statLevel(percent)}
                data-testid={`meter-${id}`}
                role="meter"
                aria-label={t.stats[id]}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
              >
                <MeterIcon grid={METER_ICONS[id]} percent={percent} />
                <span className="mm-meter-name">{t.stats[id]}</span>
                <span className="mm-meter-pct">{percent}%</span>
              </div>
            );
          })}
        </div>
      </header>

      <main className="mm-scene mm-box">
        <div className="mm-scene-bar">
          <PixelButton variant="ghost" onClick={onMenu}>
            ◄ {t.common.menu}
          </PixelButton>
          <span className="mm-scene-tag" data-testid="month">
            {t.hud.month(life.month, MONTHS_PER_YEAR)}
          </span>
        </div>
        <div className="mm-scene-body">
          <span className="mm-corner mm-corner-tl" aria-hidden="true" />
          <span className="mm-corner mm-corner-tr" aria-hidden="true" />
          <span className="mm-corner mm-corner-bl" aria-hidden="true" />
          <span className="mm-corner mm-corner-br" aria-hidden="true" />
          <p className="mm-scene-title">{t.scene.title}</p>
          <PixelButton variant="gold" onClick={onAdvance}>
            {t.scene.advance}
          </PixelButton>
          <p className="mm-scene-note">{t.scene.note}</p>
        </div>
      </main>
    </div>
  );
}
