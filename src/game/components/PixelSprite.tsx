import type { ReactElement } from "react";
import type { Sprite } from "../data/sprites";

interface PixelSpriteProps {
  sprite: Sprite;
  className?: string;
}

/** Draws a pixel-art grid as crisp SVG, merging runs of the same color. */
export function PixelSprite({ sprite, className }: PixelSpriteProps) {
  const { rows, palette } = sprite;
  const width = rows[0]?.length ?? 0;
  const rects: ReactElement[] = [];

  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const cell = row[x] ?? ".";
      let end = x + 1;
      while (end < row.length && row[end] === cell) end++;
      const fill = palette[cell];
      if (fill) {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={end - x} height={1} fill={fill} />);
      }
      x = end;
    }
  });

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rects}
    </svg>
  );
}
