import { SkeletonBlock } from "@/components/skeleton/SkeletonBlock";

export function ProductCardSkeleton({
  hasImage,
  hasVariants,
}: {
  hasImage: boolean;
  hasVariants: boolean;
}) {
  return (
    <article className={`product-card ${hasImage ? "" : "no-image"}`.trim()}>
      {hasImage && <SkeletonBlock className="product-card-image" style={{ aspectRatio: "1 / 1" }} />}
      <div className="product-card-copy">
        <SkeletonBlock style={{ height: 15, width: "70%", marginBottom: 8 }} />
        <SkeletonBlock style={{ height: 11, width: "95%", marginBottom: 4 }} />
        <SkeletonBlock style={{ height: 11, width: "45%" }} />
      </div>
      {hasVariants && (
        <div className="variant-selector">
          <SkeletonBlock style={{ width: 52, height: 24, borderRadius: 4 }} />
          <SkeletonBlock style={{ width: 52, height: 24, borderRadius: 4 }} />
        </div>
      )}
      <div className="product-card-footer">
        <SkeletonBlock style={{ width: 72, height: 24, borderRadius: 5 }} />
        <SkeletonBlock style={{ width: 48, height: 16 }} />
      </div>
    </article>
  );
}
