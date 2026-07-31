import type { Step } from "@/types/steps";
import { Icon } from "@/components/common/Icon";

export function StepHeader({
  step,
  index,
  total,
  isOpen,
  selectedCount,
  onToggle,
}: {
  step: Step;
  index: number;
  total: number;
  isOpen: boolean;
  selectedCount: number;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className="step-header"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={`step-panel-${step.id}`}
    >
      <span className="step-number">
        STEP {index + 1} OF {total}
      </span>
      <span className="step-title-row">
        <Icon name={step.icon} className="step-icon" />
        <strong className="step-title">{step.title}</strong>
        <span className="step-status">
          {selectedCount > 0 && `${selectedCount} selected`}
          <Icon name={isOpen ? "chevronUp" : "chevronDown"} className="step-chevron" />
        </span>
      </span>
    </button>
  );
}
