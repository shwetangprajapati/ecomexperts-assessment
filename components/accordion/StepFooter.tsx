import { Button } from "@/components/common/Button";

export function StepFooter({ nextLabel, onNext }: { nextLabel: string; onNext: () => void }) {
  return (
    <Button type="button" variant="outline" className="step-next" onClick={onNext}>
      Next: {nextLabel}
    </Button>
  );
}
