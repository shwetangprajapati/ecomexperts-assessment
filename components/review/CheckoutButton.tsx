"use client";

import { useState } from "react";
import { useBuilder } from "@/hooks/useBuilder";

export function CheckoutButton() {
  const { saveForLater, justSaved } = useBuilder();
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="checkout-block">
      <button type="button" className="checkout-button" onClick={() => setConfirmed(true)}>
        Checkout
      </button>
      {confirmed && <p className="checkout-confirmation">Your system is ready for checkout.</p>}
      <button type="button" className="save-link" onClick={saveForLater}>
        {justSaved ? "System saved!" : "Save my system for later"}
      </button>
    </div>
  );
}
