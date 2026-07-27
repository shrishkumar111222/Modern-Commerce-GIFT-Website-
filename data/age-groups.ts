import type { AgeGroup } from "@/types";

export const ageGroups: AgeGroup[] = [
  {
    id: "0-2",
    label: "Infants",
    range: "0–2 yrs",
    description: "Soft, sensory-safe toys for early development.",
    theme: "baby-toy",
  },
  {
    id: "3-5",
    label: "Toddlers",
    range: "3–5 yrs",
    description: "Building blocks, first puzzles and imaginative play.",
    theme: "puzzle",
  },
  {
    id: "6-10",
    label: "Kids",
    range: "6–10 yrs",
    description: "STEM kits, board games and creative craft sets.",
    theme: "educational",
  },
  {
    id: "10-plus",
    label: "Pre-Teens",
    range: "10+ yrs",
    description: "Advanced building sets, RC vehicles and strategy games.",
    theme: "remote-car",
  },
  {
    id: "teen",
    label: "Teens",
    range: "13+ yrs",
    description: "Collectibles, tech gadgets and hobby kits.",
    theme: "collectible",
  },
];
