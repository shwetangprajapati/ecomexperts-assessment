import { useMemo } from "react";
import { useBuilder } from "@/hooks/useBuilder";
import { buildSelections, computeTotals } from "@/lib/calculations";
import { groupSelectionsByCategory } from "@/lib/review";

export function useTotals() {
  const { catalog, quantities } = useBuilder();

  const selections = useMemo(
    () => buildSelections(catalog.steps, quantities),
    [catalog.steps, quantities]
  );
  const totals = useMemo(() => computeTotals(selections), [selections]);
  const groups = useMemo(() => groupSelectionsByCategory(selections), [selections]);

  return { selections, totals, groups };
}
