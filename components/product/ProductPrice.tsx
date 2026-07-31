import { formatMoney } from "@/lib/review";

export function ProductPrice({
  price,
  compareAt,
  suffix,
  className = "",
}: {
  price: number;
  compareAt?: number;
  suffix?: string;
  className?: string;
}) {
  const showCompare = compareAt !== undefined && compareAt > price;
  return (
    <div className={`product-price ${className}`.trim()}>
      {showCompare && <del>{formatMoney(compareAt)}</del>}
      <strong>{price === 0 ? "FREE" : formatMoney(price)}</strong>
      {suffix && price > 0 && <span className="price-suffix">{suffix}</span>}
    </div>
  );
}
