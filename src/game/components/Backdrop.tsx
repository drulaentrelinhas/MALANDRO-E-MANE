import { useMemo, type ReactElement } from "react";

const W = 180;
const H = 320;

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function skyline(seed: number, minH: number, maxH: number, cls: string) {
  const rand = seeded(seed);
  const out: ReactElement[] = [];
  let x = -4;
  let n = 0;
  while (x < W) {
    const w = 12 + Math.floor(rand() * 14);
    const h = minH + Math.floor(rand() * (maxH - minH));
    const top = H - h;
    out.push(<rect key={`b${n}`} className={cls} x={x} y={top} width={w} height={h} />);
    if (rand() > 0.5) {
      out.push(<rect key={`r${n}`} className={cls} x={x + 3} y={top - 3} width={w - 6} height={3} />);
    }
    for (let wy = top + 4; wy < H - 4; wy += 6) {
      for (let wx = x + 3; wx < x + w - 3; wx += 5) {
        if (rand() > 0.72) {
          out.push(
            <rect key={`w${n}-${wx}-${wy}`} className="mm-bd-window" x={wx} y={wy} width={2} height={3} />,
          );
        }
      }
    }
    x += w + (rand() > 0.7 ? 2 : 0);
    n++;
  }
  return out;
}

/** Night-city pixel backdrop shared by the home and game screens. */
export function Backdrop() {
  const { bands, stars, far, near } = useMemo(() => {
    const bandCount = 16;
    const bandHeight = H / bandCount;
    const bandRects = Array.from({ length: bandCount }, (_, i) => (
      <rect
        key={i}
        x={0}
        y={i * bandHeight}
        width={W}
        height={bandHeight + 0.5}
        style={{ fill: `var(--mm-sky-${Math.min(8, Math.floor((i / (bandCount - 1)) * 8.99))})` }}
      />
    ));
    const rand = seeded(7);
    const starRects = Array.from({ length: 46 }, (_, i) => (
      <rect
        key={i}
        className={i % 5 === 0 ? "mm-bd-star mm-bd-twinkle" : "mm-bd-star"}
        x={Math.floor(rand() * W)}
        y={Math.floor(rand() * 190)}
        width={1}
        height={1}
        opacity={0.35 + rand() * 0.65}
      />
    ));
    return {
      bands: bandRects,
      stars: starRects,
      far: skyline(21, 70, 130, "mm-bd-far"),
      near: skyline(99, 26, 70, "mm-bd-near"),
    };
  }, []);

  return (
    <svg
      className="mm-backdrop"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {bands}
      {stars}
      <g className="mm-bd-moon">
        <rect x={134} y={44} width={14} height={22} />
        <rect x={130} y={48} width={22} height={14} />
        <rect x={132} y={46} width={18} height={18} />
      </g>
      <g className="mm-bd-crater">
        <rect x={136} y={50} width={4} height={3} />
        <rect x={143} y={57} width={3} height={3} />
        <rect x={138} y={59} width={2} height={2} />
      </g>
      {far}
      {near}
    </svg>
  );
}
