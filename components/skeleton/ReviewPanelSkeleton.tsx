import { SkeletonBlock } from "@/components/skeleton/SkeletonBlock";

function ReviewItemSkeleton() {
  return (
    <div className="review-item">
      <SkeletonBlock className="review-item-image" />
      <div className="review-item-copy">
        <SkeletonBlock style={{ height: 12, width: "75%" }} />
      </div>
      <SkeletonBlock style={{ width: 60, height: 22, borderRadius: 5 }} />
      <SkeletonBlock style={{ width: 42, height: 14 }} />
    </div>
  );
}

function ReviewGroupSkeleton({ rows }: { rows: number }) {
  return (
    <section className="review-group">
      <h4 className="review-group-label">
        <SkeletonBlock style={{ width: 70, height: 10 }} />
      </h4>
      {Array.from({ length: rows }, (_, i) => (
        <ReviewItemSkeleton key={i} />
      ))}
    </section>
  );
}

/** Mirrors ReviewPanel's markup/classes so swapping in the real, hydrated content doesn't shift the page. */
export function ReviewPanelSkeleton() {
  return (
    <div className="review-panel" aria-hidden="true">
      <header className="review-header">
        <p className="review-eyebrow">
          <SkeletonBlock style={{ width: 60, height: 10 }} />
        </p>
        <h2>
          <SkeletonBlock style={{ height: 22, width: "75%", marginBottom: 6 }} />
        </h2>
        <p className="review-subtitle">
          <SkeletonBlock style={{ height: 12, width: "95%", marginBottom: 4 }} />
          <SkeletonBlock style={{ height: 12, width: "60%" }} />
        </p>
      </header>

      <ReviewGroupSkeleton rows={3} />
      <ReviewGroupSkeleton rows={2} />
      <ReviewGroupSkeleton rows={1} />

      <div className="summary">
        <div className="shipping-row">
          <SkeletonBlock className="shipping-icon" />
          <SkeletonBlock style={{ height: 12, width: "50%" }} />
          <SkeletonBlock style={{ width: 40, height: 14, justifySelf: "end" }} />
        </div>

        <div className="summary-totals">
          <SkeletonBlock className="guarantee-badge" style={{ borderRadius: "50%" }} />
          <SkeletonBlock className="financing-pill" style={{ width: 90 }} />
          <SkeletonBlock className="grand-total" style={{ width: 80, height: 26 }} />
        </div>
      </div>

      <div className="checkout-block">
        <SkeletonBlock className="checkout-button" />
        <SkeletonBlock style={{ height: 12, width: "60%", margin: "10px auto 0" }} />
      </div>
    </div>
  );
}
