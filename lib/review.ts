import type { Category } from "@/types/product";
import type { Selection } from "@/types/review";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/lib/constants";

export interface ReviewGroupData {
  category: Category;
  label: string;
  items: Selection[];
}

/** Groups selections into the review panel's Cameras / Sensors / Accessories / Plan sections, in fixed order. */
export function groupSelectionsByCategory(selections: Selection[]): ReviewGroupData[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    label: CATEGORY_LABELS[category],
    items: selections.filter((item) => item.product.category === category),
  })).filter((group) => group.items.length > 0);
}

/** Product ids that have more than one variant line selected — only these need the variant label for disambiguation. */
export function productsWithMultipleVariants(items: Selection[]): Set<string> {
  const counts = new Map<string, number>();
  for (const item of items) {
    counts.set(item.product.id, (counts.get(item.product.id) ?? 0) + 1);
  }
  const result = new Set<string>();
  for (const [productId, count] of counts) {
    if (count > 1) result.add(productId);
  }
  return result;
}

export function formatMoney(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
