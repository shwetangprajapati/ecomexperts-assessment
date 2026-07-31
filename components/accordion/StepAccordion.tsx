import type { Step } from "@/types/steps";
import { useBuilder } from "@/hooks/useBuilder";
import { selectedProductCount } from "@/lib/calculations";
import { StepHeader } from "@/components/accordion/StepHeader";
import { StepContent } from "@/components/accordion/StepContent";
import { StepFooter } from "@/components/accordion/StepFooter";

export function StepAccordion({
  step,
  index,
  total,
  nextStepId,
}: {
  step: Step;
  index: number;
  total: number;
  nextStepId?: string;
}) {
  const { openStepId, toggleStep, goToStep, quantities } = useBuilder();
  const isOpen = openStepId === step.id;
  const selectedCount = selectedProductCount(step, quantities);

  return (
    <article className={`step-accordion ${isOpen ? "is-open" : ""}`.trim()}>
      <StepHeader
        step={step}
        index={index}
        total={total}
        isOpen={isOpen}
        selectedCount={selectedCount}
        onToggle={() => toggleStep(step.id)}
      />
      {isOpen && (
        <div className="step-panel" id={`step-panel-${step.id}`}>
          <StepContent step={step} />
          {nextStepId && <StepFooter nextLabel={step.next} onNext={() => goToStep(nextStepId)} />}
        </div>
      )}
    </article>
  );
}
