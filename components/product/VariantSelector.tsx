import type { Variant } from "@/types/variant";

export function VariantSelector({
  variants,
  activeId,
  onSelect,
  productTitle,
}: {
  variants: Variant[];
  activeId: string;
  onSelect: (variantId: string) => void;
  productTitle: string;
}) {
  return (
    <div className="variant-selector" role="group" aria-label={`${productTitle} color`}>
      {variants.map((variant) => (
        <button
          type="button"
          key={variant.id}
          className={`variant-chip ${variant.id === activeId ? "is-active" : ""}`.trim()}
          aria-pressed={variant.id === activeId}
          onClick={() => onSelect(variant.id)}
        >
          <i className="variant-swatch" style={{ background: variant.tone }} />
          <span>{variant.label}</span>
        </button>
      ))}
    </div>
  );
}
