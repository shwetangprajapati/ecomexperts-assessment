import type { Category } from "@/types/product";

export const STORAGE_KEY = "security-system";

export const CATEGORY_LABELS: Record<Category, string> = {
  camera: "Cameras",
  sensor: "Sensors",
  accessory: "Accessories",
  plan: "Plan",
};

export const CATEGORY_ORDER: Category[] = ["camera", "sensor", "accessory", "plan"];
