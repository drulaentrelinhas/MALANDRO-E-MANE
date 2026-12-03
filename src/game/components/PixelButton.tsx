import type { ButtonHTMLAttributes } from "react";
import { sound } from "../utils/sound";

type Variant = "icon" | "arcade" | "gold" | "ghost" | "soon" | "plain";

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

/** Every game button goes through here so it gets the retro click sound. */
export function PixelButton({
  variant = "plain",
  className = "",
  onClick,
  ...rest
}: PixelButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      className={`mm-btn mm-btn-${variant} ${className}`}
      onClick={(event) => {
        sound.click();
        onClick?.(event);
      }}
    />
  );
}
