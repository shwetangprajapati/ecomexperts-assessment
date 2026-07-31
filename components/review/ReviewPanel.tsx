import { useBuilder } from "@/hooks/useBuilder";
import { useTotals } from "@/hooks/useTotals";
import { ReviewGroup } from "@/components/review/ReviewGroup";
import { Summary } from "@/components/review/Summary";
import { CheckoutButton } from "@/components/review/CheckoutButton";

export function ReviewPanel() {
  const { catalog } = useBuilder();
  const { groups, totals } = useTotals();

  return (
    <div className="review-panel">
      <header className="review-header">
        <p className="review-eyebrow">REVIEW</p>
        <h2>Your security system</h2>
        <p className="review-subtitle">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </header>

      {groups.length > 0 ? (
        groups.map((group) => <ReviewGroup key={group.category} group={group} />)
      ) : (
        <p className="review-empty">Your selections will appear here.</p>
      )}

      <Summary totals={totals} shipping={catalog.shipping} guarantee={catalog.guarantee} />
      <CheckoutButton />
    </div>
  );
}
