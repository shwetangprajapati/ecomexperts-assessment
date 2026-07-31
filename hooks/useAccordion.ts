import { useCallback, useState } from "react";

/** Tracks which single step is expanded; opening one step closes any other. */
export function useAccordion(initialStepId: string) {
  const [openStepId, setOpenStepId] = useState(initialStepId);

  const toggleStep = useCallback((stepId: string) => {
    setOpenStepId((current) => (current === stepId ? "" : stepId));
  }, []);

  return { openStepId, setOpenStepId, toggleStep };
}
