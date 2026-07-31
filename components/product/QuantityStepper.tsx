import { Icon } from "@/components/common/Icon";

export function QuantityStepper({
  quantity,
  onChange,
  min = 0,
  label,
}: {
  quantity: number;
  onChange: (next: number) => void;
  min?: number;
  label: string;
}) {
  return (
    <div className="stepper">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        aria-label={`Decrease ${label} quantity`}
      >
        <Icon name="minus" />
      </button>
      <output aria-live="polite">{quantity}</output>
      <button type="button" onClick={() => onChange(quantity + 1)} aria-label={`Increase ${label} quantity`}>
        <Icon name="plus" />
      </button>
    </div>
  );
}
