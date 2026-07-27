import {
  Cake,
  Rabbit,
  Car,
  BrainCircuit,
  Baby,
  PuzzleIcon,
  Dices,
  Gift,
  Bike,
  PartyPopper,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Cake,
  Rabbit,
  Car,
  BrainCircuit,
  Baby,
  PuzzleIcon,
  Dices,
  Gift,
  Bike,
  PartyPopper,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Gift;
}
