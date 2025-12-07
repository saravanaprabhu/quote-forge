import { forwardRef } from "react";
import type { CompanyDetails, CustomerDetails, LineItem } from "@/lib/types";

interface QuotePreviewProps {
  quoteNumber: string;
  date: string;
  validUntil: string;
  company: CompanyDetails;
  customer: CustomerDetails;
  lineItems: LineItem[];
  discountPercent: number;
  gstRate?: number;
  notes?: string;
  termsAndConditions?: string;
}

export const QuotePreview = forwardRef<HTMLDivElement, QuotePreviewProps>(
  (
    {
      quoteNumber,
      date,
      validUntil,
      company,
      customer,
      lineItems,
      discountPercent,
      gstRate = 18,
      notes,
      termsAndConditions,
    },
    ref
  ) => {
    const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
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

    const formatDate = (dateStr: string) => {
      if (!dateStr) return "";
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    };

    return (
      <div
        ref={ref}
        className="bg-white text-black p-8 max-w-4xl mx-auto print:p-0 print:max-w-none"
        data-testid="quote-preview"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-8 border-b pb-6">
          <div className="flex items-start gap-4">
            {company.logoUrl && (
              <img
                src={company.logoUrl}
                alt="Company Logo"
                className="h-16 w-auto object-contain"
                data-testid="img-preview-logo"
              />
            )}
            <div>
              <h2 className="text-xl font-bold" data-testid="text-preview-company-name">
                {company.name || "Your Company Name"}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {company.address}
                {company.city && `, ${company.city}`}
              </p>
              <p className="text-sm text-gray-600">
                {company.state}
                {company.pincode && ` - ${company.pincode}`}
              </p>
              {company.gstin && (
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-medium">GSTIN:</span> {company.gstin}
                </p>
              )}
            </div>
          </div>
          <div className="text-right">
            <h1 className="text-3xl font-bold text-gray-800">QUOTATION</h1>
            <div className="mt-3 text-sm space-y-1">
              <p>
                <span className="text-gray-600">Quote #:</span>{" "}
                <span className="font-medium" data-testid="text-preview-quote-number">
                  {quoteNumber || "QT-001"}
                </span>
              </p>
              <p>
                <span className="text-gray-600">Date:</span>{" "}
                <span className="font-medium">{formatDate(date)}</span>
              </p>
              <p>
                <span className="text-gray-600">Valid Until:</span>{" "}
                <span className="font-medium">{formatDate(validUntil)}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bill To */}
        <div className="mb-8">
          <h3 className="text-xs uppercase tracking-wide text-gray-500 mb-2">
            Bill To
          </h3>
          <div className="border rounded-md p-4 bg-gray-50">
            <p className="font-semibold" data-testid="text-preview-customer-name">
              {customer.name || "Customer Name"}
            </p>
            <p className="text-sm text-gray-600 mt-1">{customer.address}</p>
            <p className="text-sm text-gray-600">
              {customer.city}
              {customer.state && `, ${customer.state}`}
              {customer.pincode && ` - ${customer.pincode}`}
            </p>
            {customer.gstin && (
              <p className="text-sm text-gray-600 mt-1">
                <span className="font-medium">GSTIN:</span> {customer.gstin}
              </p>
            )}
          </div>
        </div>

        {/* Line Items Table */}
        <div className="mb-8">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 border-y">
                <th className="text-left py-3 px-4 font-semibold text-sm">#</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">
                  Item & Description
                </th>
                <th className="text-right py-3 px-4 font-semibold text-sm">Qty</th>
                <th className="text-right py-3 px-4 font-semibold text-sm">
                  Unit Price
                </th>
                <th className="text-right py-3 px-4 font-semibold text-sm">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {lineItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-8 text-gray-400 italic"
                  >
                    No items added
                  </td>
                </tr>
              ) : (
                lineItems.map((item, index) => (
                  <tr
                    key={item.id}
                    className={index % 2 === 1 ? "bg-gray-50" : ""}
                    data-testid={`row-preview-item-${index}`}
                  >
                    <td className="py-3 px-4 text-sm">{index + 1}</td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-sm">{item.name}</p>
                      {item.description && (
                        <p className="text-xs text-gray-500 mt-0.5">
                          {item.description}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right text-sm tabular-nums">
                      {item.quantity}
                    </td>
                    <td className="py-3 px-4 text-right text-sm tabular-nums">
                      {formatCurrency(item.unitPrice)}
                    </td>
                    <td className="py-3 px-4 text-right text-sm font-medium tabular-nums">
                      {formatCurrency(item.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="flex justify-end mb-8">
          <div className="w-72 border rounded-md overflow-hidden">
            <div className="flex justify-between py-2 px-4 text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium tabular-nums">
                {formatCurrency(subtotal)}
              </span>
            </div>
            {discountPercent > 0 && (
              <div className="flex justify-between py-2 px-4 text-sm border-t">
                <span className="text-gray-600">
                  Discount ({discountPercent}%)
                </span>
                <span className="text-red-600 tabular-nums">
                  -{formatCurrency(discountAmount)}
                </span>
              </div>
            )}
            <div className="flex justify-between py-2 px-4 text-sm border-t">
              <span className="text-gray-600">Taxable Value</span>
              <span className="font-medium tabular-nums">
                {formatCurrency(taxableValue)}
              </span>
            </div>
            <div className="flex justify-between py-2 px-4 text-sm border-t">
              <span className="text-gray-600">GST ({gstRate}%)</span>
              <span className="font-medium tabular-nums">
                {formatCurrency(gstAmount)}
              </span>
            </div>
            <div className="flex justify-between py-3 px-4 bg-gray-100 border-t">
              <span className="font-bold">Grand Total</span>
              <span className="font-bold text-lg tabular-nums" data-testid="text-preview-grand-total">
                {formatCurrency(grandTotal)}
              </span>
            </div>
          </div>
        </div>

        {/* Notes & Terms */}
        {(notes || termsAndConditions) && (
          <div className="border-t pt-6 space-y-4">
            {notes && (
              <div>
                <h4 className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                  Notes
                </h4>
                <p className="text-sm text-gray-600">{notes}</p>
              </div>
            )}
            {termsAndConditions && (
              <div>
                <h4 className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                  Terms & Conditions
                </h4>
                <p className="text-sm text-gray-600 whitespace-pre-line">
                  {termsAndConditions}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 pt-6 border-t text-center text-xs text-gray-400">
          <p>
            Thank you for your business! Contact: {company.email || "email@example.com"}{" "}
            | {company.phone || "+91 XXXXX XXXXX"}
          </p>
        </div>
      </div>
    );
  }
);

QuotePreview.displayName = "QuotePreview";
