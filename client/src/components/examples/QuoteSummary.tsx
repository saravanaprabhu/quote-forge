import { useState } from "react";
import { QuoteSummary } from "../QuoteSummary";

export default function QuoteSummaryExample() {
  // todo: remove mock functionality
  const [discount, setDiscount] = useState(5);

  return (
    <div className="max-w-sm">
      <QuoteSummary
        subtotal={175000}
        discountPercent={discount}
        onDiscountChange={setDiscount}
        gstRate={18}
      />
    </div>
  );
}
