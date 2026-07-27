"use client";

import { useEffect } from "react";
import { useShop } from "@/lib/store/shop-store";

export function RecentlyViewedTracker({ productId }: { productId: string }) {
  const { trackViewed } = useShop();

  useEffect(() => {
    trackViewed(productId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  return null;
}
