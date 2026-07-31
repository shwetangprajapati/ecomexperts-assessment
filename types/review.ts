import type { Product } from "./product";
import type { Step } from "./steps";
import type { Variant } from "./variant";

export interface Selection {
  /** Unique key: productId, or `${productId}:${variantId}` for variant products. */
  key: string;
  product: Product;
  step: Step;
  variant?: Variant;
  quantity: number;
}

export interface Totals {
  subtotal: number;
  compareSubtotal: number;
  savings: number;
  financingPerMonth: number;
}
