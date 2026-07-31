import Image from "next/image";
import type { ShippingInfo, GuaranteeInfo } from "@/types/steps";
import type { Totals } from "@/types/review";
import { formatMoney } from "@/lib/review";
import { Icon } from "@/components/common/Icon";

export function Summary({
  totals,
  shipping,
  guarantee,
}: {
  totals: Totals;
  shipping: ShippingInfo;
  guarantee: GuaranteeInfo;
}) {
  const showCompareTotal = totals.compareSubtotal > totals.subtotal;

  return (
    <div className="summary">
      <div className="shipping-row">
        <span className="shipping-icon">
          <Icon name="truck" />
        </span>
        <strong>{shipping.label}</strong>
        <div className="shipping-price">
          {shipping.compareAt > shipping.price && <del>{formatMoney(shipping.compareAt)}</del>}
          <b>{shipping.price === 0 ? "FREE" : formatMoney(shipping.price)}</b>
        </div>
      </div>

      <div className="summary-totals">
        <Image src={guarantee.image} alt={guarantee.label} width={78} height={78} className="guarantee-badge" />
        <div className="financing-pill">as low as {formatMoney(totals.financingPerMonth)}/mo</div>
        <div className="grand-total">
          {showCompareTotal && <del>{formatMoney(totals.compareSubtotal)}</del>}
          <strong>{formatMoney(totals.subtotal)}</strong>
        </div>
        {totals.savings > 0 && (
          <p className="savings-callout">
            Congrats! You&apos;re saving {formatMoney(totals.savings)} on your security bundle!
          </p>
        )}
      </div>
    </div>
  );
}
