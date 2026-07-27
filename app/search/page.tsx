import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/features/search/search-results";

export const metadata: Metadata = {
  title: "Search Products",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchResults />
    </Suspense>
  );
}
