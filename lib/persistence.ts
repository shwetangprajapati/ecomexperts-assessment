import { STORAGE_KEY } from "@/lib/constants";
import type { ActiveVariantMap, QuantityMap } from "@/lib/calculations";

export interface PersistedSystem {
  quantities: QuantityMap;
  activeVariants: ActiveVariantMap;
  openStep: string;
}

export function loadSystem(): PersistedSystem | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedSystem>;
    if (!parsed.quantities || !parsed.activeVariants) return null;
    return {
      quantities: parsed.quantities,
      activeVariants: parsed.activeVariants,
      openStep: parsed.openStep ?? "cameras",
    };
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function saveSystem(system: PersistedSystem): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(system));
}
