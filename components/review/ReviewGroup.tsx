import type { ReviewGroupData } from "@/lib/review";
import { productsWithMultipleVariants } from "@/lib/review";
import { ReviewItem } from "@/components/review/ReviewItem";

export function ReviewGroup({ group }: { group: ReviewGroupData }) {
  const disambiguate = productsWithMultipleVariants(group.items);
  return (
    <section className="review-group">
      <h4 className="review-group-label">{group.label}</h4>
      {group.items.map((item) => (
        <ReviewItem key={item.key} selection={item} showVariantLabel={disambiguate.has(item.product.id)} />
      ))}
    </section>
  );
}
