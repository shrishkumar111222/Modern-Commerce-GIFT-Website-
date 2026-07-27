import type { Brand } from "@/types";

export const brands: Brand[] = [
  {
    id: "brand-funtoria",
    slug: "funtoria",
    name: "Funtoria",
    monogram: "FT",
    color: "#2563EB",
    description: "Award-winning educational toys designed with child psychologists.",
  },
  {
    id: "brand-cuddlebear",
    slug: "cuddlebear",
    name: "CuddleBear Co.",
    monogram: "CB",
    color: "#C2410C",
    description: "Hypoallergenic plush toys made from certified organic cotton.",
  },
  {
    id: "brand-turboracer",
    slug: "turboracer",
    name: "TurboRacer",
    monogram: "TR",
    color: "#1D4ED8",
    description: "High-performance RC vehicles built for durability and speed.",
  },
  {
    id: "brand-brightminds",
    slug: "brightminds",
    name: "BrightMinds",
    monogram: "BM",
    color: "#15803D",
    description: "STEM and STEAM learning kits trusted by 4,000+ schools.",
  },
  {
    id: "brand-littlesteps",
    slug: "littlesteps",
    name: "Little Steps",
    monogram: "LS",
    color: "#B45309",
    description: "Baby-safe, BPA-free first toys for newborns to toddlers.",
  },
  {
    id: "brand-puzzlecraft",
    slug: "puzzlecraft",
    name: "PuzzleCraft",
    monogram: "PC",
    color: "#9333EA",
    description: "Premium jigsaw and 3D puzzles with archival-quality prints.",
  },
  {
    id: "brand-partyhouse",
    slug: "partyhouse",
    name: "Party House",
    monogram: "PH",
    color: "#BE185D",
    description: "Celebration decor, hampers and party essentials since 2009.",
  },
  {
    id: "brand-activekids",
    slug: "activekids",
    name: "ActiveKids",
    monogram: "AK",
    color: "#075985",
    description: "Outdoor sports gear and ride-ons engineered for safety.",
  },
];

export function getBrandById(id: string): Brand | undefined {
  return brands.find((b) => b.id === id);
}
