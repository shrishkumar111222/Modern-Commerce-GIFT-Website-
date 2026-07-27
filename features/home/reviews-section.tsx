import { Star, BadgeCheck } from "lucide-react";
import { customerReviews } from "@/data/reviews";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { Rating } from "@/components/ui/rating";

export function ReviewsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <SectionHeader
        eyebrow="Loved by families"
        title="What Our Customers Say"
        subtitle="Real reviews from real gifting occasions."
      />

      <div className="border-border bg-surface-muted mb-8 flex flex-wrap items-center gap-4 rounded-2xl border p-5">
        <div className="flex items-center gap-2">
          <span className="text-primary-600 shadow-soft flex h-10 w-10 items-center justify-center rounded-full bg-white">
            <Star className="fill-secondary-500 text-secondary-500 h-5 w-5" />
          </span>
          <div>
            <p className="text-ink text-lg font-extrabold">4.8 out of 5</p>
            <p className="text-ink-subtle text-xs">Based on 3,214 Google Reviews</p>
          </div>
        </div>
        <span className="bg-border hidden h-8 w-px sm:block" />
        <p className="text-ink-muted text-sm">
          Google Reviews sync coming soon — connect your Business Profile to display live ratings
          here.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {customerReviews.map((review, i) => (
          <Reveal key={review.id} delay={i * 0.06}>
            <article className="border-border flex h-full flex-col gap-3 rounded-2xl border bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="bg-primary-100 text-primary-700 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold">
                  {review.avatarInitial}
                </span>
                <div>
                  <p className="text-ink flex items-center gap-1 text-sm font-bold">
                    {review.author}
                    {review.rating >= 5 && <BadgeCheck className="text-primary-600 h-3.5 w-3.5" />}
                  </p>
                  <p className="text-ink-subtle text-xs">{review.location}</p>
                </div>
              </div>
              <Rating value={review.rating} />
              <p className="text-ink-muted flex-1 text-sm leading-relaxed">
                &ldquo;{review.content}&rdquo;
              </p>
              {review.productName && (
                <p className="text-ink-subtle text-xs font-semibold">
                  Purchased: {review.productName}
                </p>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
