import type { Selection } from "@/types/review";
import { useBuilder } from "@/hooks/useBuilder";
import { ProductImage } from "@/components/product/ProductImage";
import { QuantityStepper } from "@/components/product/QuantityStepper";
import { ProductPrice } from "@/components/product/ProductPrice";

export function ReviewItem({
  selection,
  showVariantLabel,
}: {
  selection: Selection;
  showVariantLabel: boolean;
}) {
  const { setQuantity } = useBuilder();
  const { product, variant, quantity } = selection;
  const name = variant && showVariantLabel ? `${product.title} · ${variant.label}` : product.title;

  return (
    <div className="review-item">
      {product.image && <ProductImage src={product.image} alt={product.title} className="review-item-image" />}
      <div className="review-item-copy">
        <strong>{name}</strong>
      </div>
      {product.isPlan ? (
        <span aria-hidden="true" />
      ) : (
        <QuantityStepper
          quantity={quantity}
          min={product.required ? 1 : 0}
          label={name}
          onChange={(next) => setQuantity(product.id, next, variant?.id)}
        />
      )}
      <ProductPrice
        price={product.price * quantity}
        compareAt={product.compareAt ? product.compareAt * quantity : undefined}
        className="review-item-price"
      />
    </div>
  );
}
