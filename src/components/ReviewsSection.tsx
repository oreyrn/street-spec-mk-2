import { Star } from 'lucide-react';
import { BRAND, REVIEWS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function ReviewsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="reviews"
      ref={ref}
      className="border-b border-[#1E262D] bg-[#0E1215] py-[72px] md:py-[120px]"
    >
      <div
        className={`mx-auto max-w-[1200px] px-6 md:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col gap-6 border-b border-[#1E262D] pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 h-[2px] w-16 spec-rule" aria-hidden="true" />
            <p className="font-accent text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#2EC4F1]">
              Customer Feedback
            </p>
            <h2 className="mt-4 font-display text-[36px] md:text-[52px] font-bold uppercase leading-[1.0] tracking-[0.01em] text-white text-balance">
              What drivers say.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-[#2EC4F1]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#2EC4F1]" aria-hidden="true" />
              ))}
            </div>
            <div className="text-[15px] text-white tabular-nums">
              <strong>{BRAND.ratingSummary.rating.toFixed(1)}</strong>{' '}
              <span className="text-[#9AA5B4]">
                based on {BRAND.ratingSummary.count} Google reviews
              </span>
            </div>
          </div>
        </div>

        {/* Typographic editorial review layout (zero boxed carousels or embedded screenshots) */}
        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between border-b border-[#1E262D] pb-8"
            >
              <p className="text-[17px] leading-[1.6] text-white/95">
                &ldquo;{review.quote}&rdquo;
              </p>
              <footer className="mt-6 flex items-center justify-between text-[13px] text-[#9AA5B4]">
                <span className="font-semibold text-white">
                  {review.firstName}
                </span>
                <span>
                  {review.context ? `${review.context} · ` : ''}
                  {review.source}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
