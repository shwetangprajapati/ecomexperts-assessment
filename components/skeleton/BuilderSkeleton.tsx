import type { Step } from "@/types/steps";
import { SkeletonBlock } from "@/components/skeleton/SkeletonBlock";
import { ProductCardSkeleton } from "@/components/skeleton/ProductCardSkeleton";

/**
 * Mirrors Builder's markup/classes 1:1 (with the first step open, matching the
 * default seeded state) so swapping in the real content once hydrated doesn't
 * shift the page — only the leaf text/numbers change, not the structure.
 */
export function BuilderSkeleton({ steps }: { steps: Step[] }) {
  return (
    <section className="builder" aria-hidden="true">
      {steps.map((step, index) => {
        const isOpen = index === 0;
        return (
          <article key={step.id} className={`step-accordion ${isOpen ? "is-open" : ""}`.trim()}>
            <div className="step-header">
              <span className="step-number">
                <SkeletonBlock style={{ width: 70, height: 8 }} />
              </span>
              <span className="step-title-row">
                <SkeletonBlock className="step-icon" style={{ borderRadius: 4 }} />
                <SkeletonBlock style={{ height: 16, width: "55%" }} />
                <span className="step-status">
                  <SkeletonBlock style={{ width: 56, height: 12 }} />
                </span>
              </span>
            </div>
            {isOpen && (
              <div className="step-panel">
                <div className="step-cards">
                  {step.products.map((product) => (
                    <ProductCardSkeleton
                      key={product.id}
                      hasImage={Boolean(product.image)}
                      hasVariants={Boolean(product.variants)}
                    />
                  ))}
                </div>
                {index < steps.length - 1 && (
                  <SkeletonBlock className="step-next" style={{ borderRadius: 6 }} />
                )}
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
