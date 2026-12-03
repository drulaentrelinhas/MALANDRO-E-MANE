import { useId, type ReactElement } from "react";

interface MeterIconProps {
  grid: string[];
  percent: number;
}

function runs(grid: string[], pick: (cell: string) => boolean) {
  const out: ReactElement[] = [];
  grid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const cell = row[x] ?? ".";
      let end = x + 1;
      while (end < row.length && row[end] === cell) end++;
      if (pick(cell)) {
        out.push(
          <rect
            key={`${x}-${y}`}
            className={`mm-t-${cell}`}
            x={x}
            y={y}
            width={end - x}
            height={1}
          />,
        );
      }
      x = end;
    }
  });
  return out;
}

const isOutline = (cell: string) => cell === "X";
const isInside = (cell: string) => cell !== "X" && cell !== ".";

/** A pixel icon whose inside fills with color from the bottom up. */
export function MeterIcon({ grid, percent }: MeterIconProps) {
  const clipId = `mm-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const size = grid.length;
  const width = grid[0]?.length ?? size;

  const insideRows = grid
    .map((row, y) => ([...row].some(isInside) ? y : -1))
    .filter((y) => y >= 0);
  const top = insideRows[0] ?? 0;
  const bottom = (insideRows[insideRows.length - 1] ?? size - 1) + 1;
  const level = Math.max(0, Math.min(100, percent)) / 100;
  const fillTop = bottom - (bottom - top) * level;

  const inside = runs(grid, isInside);

  return (
    <svg
      className="mm-meter-icon"
      viewBox={`0 0 ${width} ${size}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <rect className="mm-meter-clip" x={0} y={fillTop} width={width} height={size} />
        </clipPath>
      </defs>
      <g className="mm-meter-outline">{runs(grid, isOutline)}</g>
      <g className="mm-meter-empty">{inside}</g>
      <g className="mm-meter-fill" clipPath={`url(#${clipId})`}>
        {inside}
      </g>
    </svg>
  );
}
