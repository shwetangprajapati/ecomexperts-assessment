import type { Product } from "@/types/product";
import { useBuilder } from "@/hooks/useBuilder";
import { activeQuantity } from "@/lib/calculations";
import { ProductBadge } from "@/components/product/ProductBadge";
import { ProductImage } from "@/components/product/ProductImage";
import { ProductPrice } from "@/components/product/ProductPrice";
import { QuantityStepper } from "@/components/product/QuantityStepper";
import { VariantSelector } from "@/components/product/VariantSelector";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";

export function ProductCard({ product }: { product: Product }) {
  const { quantities, activeVariants, setQuantity, selectVariant } = useBuilder();

  const quantity = activeQuantity(product, quantities, activeVariants);
  const activeVariantId = product.variants
    ? activeVariants[product.id] ?? product.variants[0].id
    : undefined;
  const isSelected = quantity > 0;

  const cardClass = [
    "product-card",
    isSelected && "is-selected",
    !product.image && "no-image",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClass}>
      {product.badge && <ProductBadge label={product.badge} />}
      {product.image && (
        <ProductImage src={product.image} alt={product.title} className="product-card-image" />
      )}
      <div className="product-card-copy">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        {product.learnMoreHref && (
          <a href={product.learnMoreHref} className="learn-more">
            Learn More
          </a>
        )}
      </div>
      {product.variants && activeVariantId && (
        <VariantSelector
          variants={product.variants}
          activeId={activeVariantId}
          onSelect={(variantId) => selectVariant(product.id, variantId)}
          productTitle={product.title}
        />
      )}
      <div className="product-card-footer">
        {product.isPlan ? (
          <Button
            type="button"
            variant={isSelected ? "primary" : "outline"}
            className="plan-toggle"
            onClick={() => setQuantity(product.id, isSelected ? 0 : 1)}
            aria-pressed={isSelected}
          >
            {isSelected ? (
              <>
                <Icon name="check" /> Selected
              </>
            ) : (
              "Select this plan"
            )}
          </Button>
        ) : (
          <QuantityStepper
            quantity={quantity}
            min={product.required ? 1 : 0}
            label={product.title}
            onChange={(next) => setQuantity(product.id, next, activeVariantId)}
          />
        )}
        <ProductPrice price={product.price} compareAt={product.compareAt} suffix={product.priceSuffix} />
      </div>
    </article>
  );
}
