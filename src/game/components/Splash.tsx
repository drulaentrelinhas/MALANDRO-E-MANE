import { useEffect, useState } from "react";
import type { Locale } from "../locales";

export const SPLASH_MS = 3000;

interface SplashProps {
  t: Locale;
  onDone: () => void;
}

/** Hand-drawn "VideoScribe" opening: an eye with a stroke above and below. */
export function Splash({ t, onDone }: SplashProps) {
  const [wiggle, setWiggle] = useState(true);

  useEffect(() => {
    setWiggle(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const id = window.setTimeout(onDone, SPLASH_MS);
    return () => window.clearTimeout(id);
  }, [onDone]);

  return (
    <div className="mm-splash" role="status" aria-label={`${t.splash.brand} — ${t.splash.loading}`}>
      <svg className="mm-splash-grain" aria-hidden="true" focusable="false">
        <filter id="mm-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#mm-grain)" />
      </svg>

      <svg className="mm-splash-art" viewBox="0 0 220 200" aria-hidden="true" focusable="false">
        <defs>
          <filter id="mm-boil" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1" result="n">
              {wiggle && (
                <animate
                  attributeName="seed"
                  values="1;4;7;2;9;5"
                  dur="0.6s"
                  calcMode="discrete"
                  repeatCount="indefinite"
                />
              )}
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
        </defs>
        <g filter="url(#mm-boil)" className="mm-sketch">
          <path className="mm-draw mm-d1" pathLength={1} d="M30 78 Q110 16 190 76" />
          <path className="mm-draw mm-d2" pathLength={1} d="M30 78 Q110 138 190 76" />
          <path
            className="mm-draw mm-d3"
            pathLength={1}
            d="M110 51 a26 26 0 1 1 -0.1 0 M110 51 a26 26 0 0 1 4 1"
          />
          <circle className="mm-pupil" cx={110} cy={77} r={10} />
          <path className="mm-draw mm-d4" pathLength={1} d="M78 24 Q110 10 144 22" />
          <path className="mm-draw mm-d5" pathLength={1} d="M80 134 Q112 146 142 132" />
          <text className="mm-splash-brand" x={110} y={186} textAnchor="middle">
            {t.splash.brand}
          </text>
        </g>
      </svg>

      <div className="mm-loadbar" aria-hidden="true">
        <div className="mm-loadbar-fill" />
      </div>
      <p className="mm-loadtext" aria-hidden="true">
        {t.splash.loading}
        <span className="mm-dots">...</span>
      </p>
    </div>
  );
}
