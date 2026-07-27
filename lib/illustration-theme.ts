import type { IllustrationTheme } from "@/types";
import {
  Rabbit,
  Car,
  PuzzleIcon,
  Dices,
  Baby,
  Gift,
  Bike,
  BrainCircuit,
  Sparkles,
  Palette,
  PartyPopper,
  Joystick,
  type LucideIcon,
} from "lucide-react";

export interface ThemeVisual {
  icon: LucideIcon;
  from: string;
  to: string;
  tint: string;
}

export const illustrationThemes: Record<IllustrationTheme, ThemeVisual> = {
  "soft-toy": { icon: Rabbit, from: "#FFEDD5", to: "#FED7AA", tint: "#EA580C" },
  "remote-car": { icon: Car, from: "#DBEAFE", to: "#BFDBFE", tint: "#1D4ED8" },
  puzzle: { icon: PuzzleIcon, from: "#EDE9FE", to: "#DDD6FE", tint: "#7C3AED" },
  "board-game": { icon: Dices, from: "#FCE7F3", to: "#FBCFE8", tint: "#DB2777" },
  "baby-toy": { icon: Baby, from: "#FEF3C7", to: "#FDE68A", tint: "#D97706" },
  hamper: { icon: Gift, from: "#FFE4E6", to: "#FECDD3", tint: "#E11D48" },
  educational: { icon: BrainCircuit, from: "#DCFCE7", to: "#BBF7D0", tint: "#15803D" },
  outdoor: { icon: Bike, from: "#CFFAFE", to: "#A5F3FC", tint: "#0891B2" },
  collectible: { icon: Sparkles, from: "#E0E7FF", to: "#C7D2FE", tint: "#4338CA" },
  "art-craft": { icon: Palette, from: "#FEE2E2", to: "#FECACA", tint: "#DC2626" },
  festival: { icon: PartyPopper, from: "#FFEDD5", to: "#FDBA74", tint: "#C2410C" },
  "electronic-toy": { icon: Joystick, from: "#E0F2FE", to: "#BAE6FD", tint: "#0369A1" },
};

export function getThemeVisual(theme: IllustrationTheme): ThemeVisual {
  return illustrationThemes[theme] ?? illustrationThemes.hamper;
}
