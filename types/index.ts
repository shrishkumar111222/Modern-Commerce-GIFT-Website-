export type IllustrationTheme =
  | "soft-toy"
  | "remote-car"
  | "puzzle"
  | "board-game"
  | "baby-toy"
  | "hamper"
  | "educational"
  | "outdoor"
  | "collectible"
  | "art-craft"
  | "festival"
  | "electronic-toy";

export type AgeGroupId = "0-2" | "3-5" | "6-10" | "10-plus" | "teen";

export type OccasionId =
  | "birthday"
  | "anniversary"
  | "baby-shower"
  | "return-gifts"
  | "wedding"
  | "corporate"
  | "festivals";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  theme: IllustrationTheme;
  productCount: number;
  featured?: boolean;
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  monogram: string;
  color: string;
  description: string;
}

export interface AgeGroup {
  id: AgeGroupId;
  label: string;
  range: string;
  description: string;
  theme: IllustrationTheme;
}

export interface Occasion {
  id: OccasionId;
  slug: string;
  label: string;
  description: string;
  theme: IllustrationTheme;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
  helpful: number;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  brandId: string;
  categoryId: string;
  ageGroups: AgeGroupId[];
  occasions: OccasionId[];
  theme: IllustrationTheme;
  accentColor: string;
  price: number;
  originalPrice?: number;
  currency: "INR";
  rating: number;
  reviewCount: number;
  stock: number;
  stockStatus: "in-stock" | "low-stock" | "out-of-stock" | "preorder";
  sku: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  isDealOfTheDay?: boolean;
  dealEndsAt?: string;
  specifications: ProductSpecification[];
  highlights: string[];
  ageRecommendation: string;
  boxContents: string[];
  deliveryEstimateDays: [number, number];
  giftWrapAvailable: boolean;
  relatedProductIds: string[];
  frequentlyBoughtWithIds: string[];
  images: number;
  reviews: ProductReview[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "orders" | "shipping" | "returns" | "products" | "payments";
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  content: string;
  date: string;
  productName?: string;
  avatarInitial: string;
}

export interface InstagramPost {
  id: string;
  caption: string;
  likes: number;
  theme: IllustrationTheme;
}
