import type { Step } from "@/types/steps";
import { ProductCard } from "@/components/product/ProductCard";

export function StepContent({ step }: { step: Step }) {
  return (
    <div className="step-cards">
      {step.products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
