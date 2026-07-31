import type { Product } from "./product";

export type StepIcon = "camera" | "plan" | "sensor" | "protection";

export interface Step {
  id: string;
  title: string;
  icon: StepIcon;
  /** Label used on the "Next: …" button that advances to this step from the previous one. */
  next: string;
  products: Product[];
}

export interface ShippingInfo {
  label: string;
  compareAt: number;
  price: number;
}

export interface GuaranteeInfo {
  image: string;
  label: string;
}

export interface Catalog {
  shipping: ShippingInfo;
  guarantee: GuaranteeInfo;
  steps: Step[];
}
