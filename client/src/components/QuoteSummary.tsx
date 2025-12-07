import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import type { QuoteSummaryData } from "@/lib/types";

interface QuoteSummaryProps {
  subtotal: number;
  discountPercent: number;
  onDiscountChange: (percent: number) => void;
  gstRate?: number;
}

export function QuoteSummary({
  subtotal,
  discountPercent,
  onDiscountChange,
  gstRate = 18,
}: QuoteSummaryProps) {
  const discountAmount = subtotal * (discountPercent / 100);
  const taxableValue = subtotal - discountAmount;
  const gstAmount = taxableValue * (gstRate / 100);
  const grandTotal = taxableValue + gstAmount;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Quote Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-medium tabular-nums" data-testid="text-subtotal">
            {formatCurrency(subtotal)}
          </span>
        </div>

        <div className="flex justify-between items-center gap-4">
          <Label htmlFor="discount" className="text-muted-foreground whitespace-nowrap">
            Discount (%)
          </Label>
          <Input
            id="discount"
            type="number"
            value={discountPercent}
            onChange={(e) => onDiscountChange(parseFloat(e.target.value) || 0)}
            min={0}
            max={100}
            step={0.5}
            className="w-20 text-right tabular-nums"
            data-testid="input-discount"
          />
        </div>

        {discountPercent > 0 && (
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Discount Amount</span>
            <span className="text-destructive tabular-nums" data-testid="text-discount-amount">
              -{formatCurrency(discountAmount)}
            </span>
          </div>
        )}

        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Taxable Value</span>
          <span className="font-medium tabular-nums" data-testid="text-taxable-value">
            {formatCurrency(taxableValue)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">GST ({gstRate}%)</span>
          <span className="font-medium tabular-nums" data-testid="text-gst-amount">
            {formatCurrency(gstAmount)}
          </span>
        </div>

        <Separator />

        <div className="flex justify-between items-center">
          <span className="font-semibold text-lg">Grand Total</span>
          <span className="font-bold text-xl tabular-nums text-primary" data-testid="text-grand-total">
            {formatCurrency(grandTotal)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
