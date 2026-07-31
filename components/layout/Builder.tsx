import { useBuilder } from "@/hooks/useBuilder";
import { StepAccordion } from "@/components/accordion/StepAccordion";

export function Builder() {
  const { catalog } = useBuilder();
  const { steps } = catalog;

  return (
    <section className="builder" aria-label="Build your system">
      {steps.map((step, index) => (
        <StepAccordion
          key={step.id}
          step={step}
          index={index}
          total={steps.length}
          nextStepId={steps[index + 1]?.id}
        />
      ))}
    </section>
  );
}
