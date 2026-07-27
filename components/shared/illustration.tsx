import { getThemeVisual } from "@/lib/illustration-theme";
import type { IllustrationTheme } from "@/types";
import { cn } from "@/lib/utils";

interface IllustrationProps {
  theme: IllustrationTheme;
  className?: string;
  iconClassName?: string;
  seed?: number;
  style?: React.CSSProperties;
}

/**
 * Brand-consistent generative artwork used in place of photography.
 * Deterministic per theme + seed so the same product always renders the same tile.
 */
export function Illustration({
  theme,
  className,
  iconClassName,
  seed = 0,
  style,
}: IllustrationProps) {
  const { icon: Icon, from, to, tint } = getThemeVisual(theme);
  const blobOffset = (seed % 5) * 8;

  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`, ...style }}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 200 200"
        preserveAspectRatio="none"
      >
        <circle cx={40 + blobOffset} cy={30} r="55" fill="white" fillOpacity="0.35" />
        <circle cx={170 - blobOffset} cy={175} r="70" fill="white" fillOpacity="0.25" />
      </svg>
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <pattern id={`dots-${theme}-${seed}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill={tint} fillOpacity="0.15" />
        </pattern>
        <rect width="100%" height="100%" fill={`url(#dots-${theme}-${seed})`} />
      </svg>
      <Icon
        className={cn("relative drop-shadow-sm", iconClassName ?? "h-16 w-16")}
        style={{ color: tint }}
        strokeWidth={1.5}
      />
    </div>
  );
}
