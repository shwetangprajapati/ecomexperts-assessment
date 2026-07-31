import type { Variant } from "./variant";

export type Category = "camera" | "sensor" | "accessory" | "plan";

export interface Product {
  id: string;
  category: Category;
  title: string;
  description: string;
  price: number;
  /** Pre-discount price. When set and greater than price, a strikethrough is shown. */
  compareAt?: number;
  /** e.g. "Save 22%" */
  badge?: string;
  image?: string;
  learnMoreHref?: string;
  variants?: Variant[];
  /** Seeded starting quantity for products with no variants. */
  defaultQuantity?: number;
  /** Suffix appended after the price, e.g. "/mo" for subscriptions. */
  priceSuffix?: string;
  /** Plan-type products are single-select (quantity 0 or 1) instead of steppable. */
  isPlan?: boolean;
  /** Required items can't be reduced below one unit (stepper's minus is disabled at 1). */
  required?: boolean;
}
