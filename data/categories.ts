import type { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "cat-birthday-gifts",
    slug: "birthday-gifts",
    name: "Birthday Gifts",
    description: "Curated surprises for every age, from first birthdays to sweet sixteens.",
    icon: "Cake",
    theme: "hamper",
    productCount: 86,
    featured: true,
  },
  {
    id: "cat-soft-toys",
    slug: "soft-toys",
    name: "Soft Toys",
    description: "Huggable, hypoallergenic plush companions made for cuddles.",
    icon: "Rabbit",
    theme: "soft-toy",
    productCount: 64,
    featured: true,
  },
  {
    id: "cat-remote-cars",
    slug: "remote-control-cars",
    name: "Remote Cars",
    description: "High-speed RC cars, trucks and drift machines for young racers.",
    icon: "Car",
    theme: "remote-car",
    productCount: 41,
    featured: true,
  },
  {
    id: "cat-educational-toys",
    slug: "educational-toys",
    name: "Educational Toys",
    description: "STEM kits, learning tablets and skill-building games.",
    icon: "BrainCircuit",
    theme: "educational",
    productCount: 78,
    featured: true,
  },
  {
    id: "cat-baby-toys",
    slug: "baby-toys",
    name: "Baby Toys",
    description: "Sensory-safe rattles, teethers and first toys for little ones.",
    icon: "Baby",
    theme: "baby-toy",
    productCount: 52,
    featured: true,
  },
  {
    id: "cat-puzzles",
    slug: "puzzles",
    name: "Puzzles",
    description: "Jigsaws, 3D puzzles and brain teasers for every skill level.",
    icon: "PuzzleIcon",
    theme: "puzzle",
    productCount: 47,
    featured: true,
  },
  {
    id: "cat-board-games",
    slug: "board-games",
    name: "Board Games",
    description: "Family game nights made better with strategy and party games.",
    icon: "Dices",
    theme: "board-game",
    productCount: 39,
    featured: true,
  },
  {
    id: "cat-gift-hampers",
    slug: "gift-hampers",
    name: "Gift Hampers",
    description: "Ready-to-gift curated hampers for every occasion, beautifully packed.",
    icon: "Gift",
    theme: "hamper",
    productCount: 33,
    featured: true,
  },
  {
    id: "cat-outdoor-toys",
    slug: "outdoor-toys",
    name: "Outdoor Toys",
    description: "Bicycles, scooters, sports sets and backyard play equipment.",
    icon: "Bike",
    theme: "outdoor",
    productCount: 45,
    featured: true,
  },
  {
    id: "cat-festival-gifts",
    slug: "festival-gifts",
    name: "Festival Gifts",
    description: "Diwali, Rakhi, Christmas and New Year gifting made effortless.",
    icon: "PartyPopper",
    theme: "festival",
    productCount: 58,
    featured: true,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
