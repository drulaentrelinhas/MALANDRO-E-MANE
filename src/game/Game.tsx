import { useCallback, useEffect, useState } from "react";
import { Backdrop } from "./components/Backdrop";
import { GameScreen } from "./components/GameScreen";
import { Home } from "./components/Home";
import { Splash } from "./components/Splash";
import { DEFAULT_LANG, locales } from "./locales";
import type { CharacterId, LangCode, LifeState, ScreenId } from "./types";
import { advanceDay, newLife } from "./utils/life";
import { sound } from "./utils/sound";

export function Game() {
  const [screen, setScreen] = useState<ScreenId>("splash");
  const [lang, setLang] = useState<LangCode>(DEFAULT_LANG);
  const [muted, setMuted] = useState(false);
  const [character, setCharacter] = useState<CharacterId>("male");
  const [coins] = useState(0);
  const [life, setLife] = useState<LifeState>(newLife);
  const t = locales[lang];

  // Title and page language follow the selected language.
  useEffect(() => {
    document.title = `${t.title} — Portal Entrelinhas`;
    document.documentElement.lang = t.code;
  }, [t]);

  // Music starts on the first touch, click or key press.
  useEffect(() => {
    const start = () => {
      sound.unlock();
      sound.startMusic();
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
    window.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);
    const onVisibility = () => sound.setActive(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      document.removeEventListener("visibilitychange", onVisibility);
      sound.stopMusic();
    };
  }, []);

  useEffect(() => {
    sound.setMuted(muted);
  }, [muted]);

  const toggleMute = useCallback(() => setMuted((value) => !value), []);
  const leaveSplash = useCallback(() => setScreen("home"), []);

  return (
    <div className="mm-stage">
      <div className="mm-console">
        <div className="mm-console-top" aria-hidden="true">
          <span className="mm-console-led" />
          <span className="mm-console-brand">Portal Entrelinhas</span>
          <span className="mm-console-grill" />
        </div>

        <div className="mm-screen" data-screen={screen} data-character={character}>
          {screen !== "splash" && <Backdrop />}
          <div className="mm-screen-inner">
            {screen === "splash" && <Splash t={t} onDone={leaveSplash} />}
            {screen === "home" && (
              <Home
                t={t}
                lang={lang}
                onLang={setLang}
                muted={muted}
                onToggleMute={toggleMute}
                coins={coins}
                character={character}
                onCharacter={setCharacter}
                onStart={() => {
                  setLife(newLife());
                  setScreen("play");
                }}
              />
            )}
            {screen === "play" && (
              <GameScreen
                t={t}
                life={life}
                coins={coins}
                muted={muted}
                onToggleMute={toggleMute}
                onAdvance={() => setLife((current) => advanceDay(current))}
                onMenu={() => setScreen("home")}
              />
            )}
          </div>
        </div>

        <div className="mm-console-bottom" aria-hidden="true">
          <span className="mm-dpad" />
          <span className="mm-console-pills">
            <i />
            <i />
          </span>
          <span className="mm-ab">
            <i>B</i>
            <i>A</i>
          </span>
        </div>
      </div>
    </div>
  );
}
