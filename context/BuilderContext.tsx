"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import catalogData from "@/data/products.json";
import type { Catalog } from "@/types/steps";
import { useAccordion } from "@/hooks/useAccordion";
import {
  type ActiveVariantMap,
  type QuantityMap,
  findProduct,
  keyFor,
  seedActiveVariants,
  seedQuantities,
} from "@/lib/calculations";
import { loadSystem, saveSystem } from "@/lib/persistence";

const catalog = catalogData as Catalog;

export interface BuilderContextValue {
  catalog: Catalog;
  quantities: QuantityMap;
  activeVariants: ActiveVariantMap;
  openStepId: string;
  toggleStep: (stepId: string) => void;
  goToStep: (stepId: string) => void;
  setQuantity: (productId: string, quantity: number, variantId?: string) => void;
  selectVariant: (productId: string, variantId: string) => void;
  saveForLater: () => void;
  justSaved: boolean;
  /** False until the one-time localStorage restore has run; lets the UI show a skeleton instead of a flash of default state that then jumps to the restored one. */
  hasHydrated: boolean;
}

export const BuilderContext = createContext<BuilderContextValue | null>(null);

export function BuilderProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<QuantityMap>(() => seedQuantities(catalog.steps));
  const [activeVariants, setActiveVariants] = useState<ActiveVariantMap>(() =>
    seedActiveVariants(catalog.steps)
  );
  const { openStepId, setOpenStepId, toggleStep } = useAccordion(catalog.steps[0].id);
  const [justSaved, setJustSaved] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);
  const savedTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    // One-time sync from localStorage (an external system) after mount; the seeded
    // state above is what's server-rendered, so this can't run during SSR/hydration.
    // hasHydrated stays false until this resolves so the UI can show a skeleton
    // instead of a flash of default state that then jumps to the restored one.
    const restored = loadSystem();
    if (restored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuantities(restored.quantities);
      setActiveVariants(restored.activeVariants);
      setOpenStepId(restored.openStep);
    }
    setHasHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => clearTimeout(savedTimeout.current), []);

  const setQuantity = useCallback((productId: string, quantity: number, variantId?: string) => {
    const product = findProduct(catalog.steps, productId);
    if (!product) return;
    const minimum = product.required ? 1 : 0;
    const nextQuantity = Math.max(minimum, quantity);
    const key = keyFor(product, variantId);
    setQuantities((current) => ({ ...current, [key]: nextQuantity }));
  }, []);

  const selectVariant = useCallback((productId: string, variantId: string) => {
    setActiveVariants((current) => ({ ...current, [productId]: variantId }));
  }, []);

  const goToStep = useCallback(
    (stepId: string) => {
      setOpenStepId(stepId);
    },
    [setOpenStepId]
  );

  const saveForLater = useCallback(() => {
    saveSystem({ quantities, activeVariants, openStep: openStepId });
    setJustSaved(true);
    clearTimeout(savedTimeout.current);
    savedTimeout.current = setTimeout(() => setJustSaved(false), 2500);
  }, [quantities, activeVariants, openStepId]);

  const value = useMemo<BuilderContextValue>(
    () => ({
      catalog,
      quantities,
      activeVariants,
      openStepId,
      toggleStep,
      goToStep,
      setQuantity,
      selectVariant,
      saveForLater,
      justSaved,
      hasHydrated,
    }),
    [
      quantities,
      activeVariants,
      openStepId,
      toggleStep,
      goToStep,
      setQuantity,
      selectVariant,
      saveForLater,
      justSaved,
      hasHydrated,
    ]
  );

  return <BuilderContext.Provider value={value}>{children}</BuilderContext.Provider>;
}
