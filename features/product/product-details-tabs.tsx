"use client";

import { Star } from "lucide-react";
import type { Product } from "@/types";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Rating } from "@/components/ui/rating";
import { customerReviews } from "@/data/reviews";

export function ProductDetailsTabs({ product }: { product: Product }) {
  const matchedReviews = customerReviews.filter((r) => r.productName === product.name);
  const ratingBuckets = [5, 4, 3, 2, 1].map((star) => ({
    star,
    percent:
      star === Math.round(product.rating) ? 62 : star === Math.round(product.rating) - 1 ? 24 : 5,
  }));

  return (
    <Tabs defaultValue="description" className="mt-14">
      <TabsList>
        <TabsTrigger value="description">Description</TabsTrigger>
        <TabsTrigger value="specifications">Specifications</TabsTrigger>
        <TabsTrigger value="delivery">Delivery Info</TabsTrigger>
        <TabsTrigger value="reviews">Reviews ({product.reviewCount})</TabsTrigger>
      </TabsList>

      <TabsContent value="description">
        <div className="max-w-3xl space-y-4">
          <p className="text-ink-muted leading-relaxed">{product.description}</p>
          <div>
            <h3 className="text-ink mb-2 text-sm font-bold">What&apos;s in the box</h3>
            <ul className="text-ink-muted grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2">
              {product.boxContents.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="bg-primary-600 h-1.5 w-1.5 shrink-0 rounded-full" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface-muted rounded-xl p-4">
            <h3 className="text-ink text-sm font-bold">Age Recommendation</h3>
            <p className="text-ink-muted mt-1 text-sm">{product.ageRecommendation}</p>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="specifications">
        <dl className="divide-border border-border max-w-2xl divide-y rounded-xl border">
          {product.specifications.map((spec) => (
            <div key={spec.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
              <dt className="text-ink font-semibold">{spec.label}</dt>
              <dd className="text-ink-muted text-right">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </TabsContent>

      <TabsContent value="delivery">
        <div className="text-ink-muted max-w-2xl space-y-3 text-sm">
          <p>
            Estimated delivery:{" "}
            <strong className="text-ink">
              {product.deliveryEstimateDays[0]}-{product.deliveryEstimateDays[1]} business days
            </strong>{" "}
            from order confirmation. Orders are dispatched within 24 hours on business days.
          </p>
          <p>
            Cash on Delivery available for orders under ₹10,000. Free shipping on orders above ₹999.
          </p>
          <p>
            {product.giftWrapAvailable
              ? "Complimentary gift wrapping available at checkout, with a personalized message card."
              : "Gift wrapping is not available for this item due to its size."}
          </p>
          <p>
            7-day easy return window from the date of delivery, for unused items in original
            packaging.
          </p>
        </div>
      </TabsContent>

      <TabsContent value="reviews">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-ink text-4xl font-extrabold">{product.rating.toFixed(1)}</span>
              <div>
                <Rating value={product.rating} size="md" />
                <p className="text-ink-subtle mt-1 text-xs">{product.reviewCount} ratings</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-1.5">
              {ratingBuckets.map((bucket) => (
                <div key={bucket.star} className="text-ink-subtle flex items-center gap-2 text-xs">
                  <span className="flex w-8 items-center gap-0.5">
                    {bucket.star} <Star className="fill-secondary-500 text-secondary-500 h-3 w-3" />
                  </span>
                  <span className="bg-border h-2 flex-1 overflow-hidden rounded-full">
                    <span
                      className="bg-secondary-700 block h-full rounded-full"
                      style={{ width: `${bucket.percent}%` }}
                    />
                  </span>
                  <span className="w-8 text-right">{bucket.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {matchedReviews.length === 0 ? (
              <p className="text-ink-muted text-sm">
                Be the first to share detailed feedback on this product — reviews help other parents
                shop with confidence.
              </p>
            ) : (
              matchedReviews.map((review) => (
                <div key={review.id} className="border-border border-b pb-6 last:border-b-0">
                  <div className="mb-1 flex items-center justify-between">
                    <p className="text-ink text-sm font-bold">{review.author}</p>
                    <span className="text-ink-subtle text-xs">{review.date}</span>
                  </div>
                  <Rating value={review.rating} />
                  <p className="text-ink-muted mt-2 text-sm leading-relaxed">{review.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
