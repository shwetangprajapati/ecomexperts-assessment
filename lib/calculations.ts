import type { Product } from "@/types/product";
import type { Step } from "@/types/steps";
import type { Selection, Totals } from "@/types/review";

export type QuantityMap = Record<string, number>;
export type ActiveVariantMap = Record<string, string>;

/** Storage key for a product's quantity: `${productId}:${variantId}` for variant products, else productId. */
export function keyFor(product: Product, variantId?: string): string {
  return variantId ? `${product.id}:${variantId}` : product.id;
}

function defaultVariantId(product: Product): string | undefined {
  return product.variants?.[0]?.id;
}

/** The quantity of whichever variant is currently active (or the product's own quantity if it has none). */
export function activeQuantity(
  product: Product,
  quantities: QuantityMap,
  activeVariants: ActiveVariantMap
): number {
  if (product.variants) {
    const variantId = activeVariants[product.id] ?? defaultVariantId(product);
    return quantities[keyFor(product, variantId)] ?? 0;
  }
  return quantities[product.id] ?? 0;
}

/** Count of distinct products in a step with at least one unit selected (any variant). */
export function selectedProductCount(step: Step, quantities: QuantityMap): number {
  return step.products.filter((product) => {
    if (product.variants) {
      return product.variants.some((variant) => (quantities[keyFor(product, variant.id)] ?? 0) > 0);
    }
    return (quantities[product.id] ?? 0) > 0;
  }).length;
}

/** Flattens every step/product/variant with quantity > 0 into review line items. */
export function buildSelections(steps: Step[], quantities: QuantityMap): Selection[] {
  return steps.flatMap((step) =>
    step.products.flatMap((product): Selection[] => {
      if (product.variants) {
        return product.variants
          .map((variant) => ({
            key: keyFor(product, variant.id),
            product,
            step,
            variant,
            quantity: quantities[keyFor(product, variant.id)] ?? 0,
          }))
          .filter((selection) => selection.quantity > 0);
      }
      const quantity = quantities[product.id] ?? 0;
      return quantity > 0 ? [{ key: product.id, product, step, quantity }] : [];
    })
  );
}

/** Builds the initial quantity map from each product/variant's `defaultQuantity`. */
export function seedQuantities(steps: Step[]): QuantityMap {
  const quantities: QuantityMap = {};
  for (const step of steps) {
    for (const product of step.products) {
      if (product.variants) {
        for (const variant of product.variants) {
          quantities[keyFor(product, variant.id)] = variant.defaultQuantity;
        }
      } else {
        quantities[product.id] = product.defaultQuantity ?? 0;
      }
    }
  }
  return quantities;
}

/** The initially active variant per product: whichever variant was seeded with a quantity, else the first. */
export function seedActiveVariants(steps: Step[]): ActiveVariantMap {
  const activeVariants: ActiveVariantMap = {};
  for (const step of steps) {
    for (const product of step.products) {
      if (!product.variants) continue;
      const seeded = product.variants.find((variant) => variant.defaultQuantity > 0);
      activeVariants[product.id] = (seeded ?? product.variants[0]).id;
    }
  }
  return activeVariants;
}

export function findProduct(steps: Step[], productId: string): Product | undefined {
  for (const step of steps) {
    const product = step.products.find((candidate) => candidate.id === productId);
    if (product) return product;
  }
  return undefined;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function computeTotals(selections: Selection[]): Totals {
  const subtotal = selections.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const compareSubtotal = selections.reduce(
    (sum, item) => sum + (item.product.compareAt ?? item.product.price) * item.quantity,
    0
  );
  return {
    subtotal: round2(subtotal),
    compareSubtotal: round2(compareSubtotal),
    savings: round2(compareSubtotal - subtotal),
    financingPerMonth: round2(subtotal / 12),
  };
}
