import { useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Printer, Eye, EyeOff } from "lucide-react";
import { CompanyDetailsForm } from "@/components/CompanyDetailsForm";
import { CustomerDetailsForm } from "@/components/CustomerDetailsForm";
import { LineItemsTable } from "@/components/LineItemsTable";
import { QuoteSummary } from "@/components/QuoteSummary";
import { QuotePreview } from "@/components/QuotePreview";
import { PriceBookModal } from "@/components/PriceBookModal";
import type { CompanyDetails, CustomerDetails, LineItem, PriceBookItem } from "@/lib/types";

interface ApiPriceBookItem {
  id: string;
  name: string;
  description: string;
  unitPrice: string;
}

function mapApiToLocal(item: ApiPriceBookItem): PriceBookItem {
  return {
    id: item.id,
    name: item.name,
    description: item.description,
    unitPrice: parseFloat(item.unitPrice),
  };
}

export default function NewQuote() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [showPreview, setShowPreview] = useState(true);
  const [priceBookOpen, setPriceBookOpen] = useState(false);

  const [quoteNumber, setQuoteNumber] = useState(() => {
    const now = new Date();
    return `QT-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
  });
  const [quoteDate, setQuoteDate] = useState(new Date().toISOString().split("T")[0]);
  const [validUntil, setValidUntil] = useState(
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );

  const [company, setCompany] = useState<CompanyDetails>({
    name: "",
    logoUrl: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    gstin: "",
    email: "",
    phone: "",
  });

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [lineItems, setLineItems] = useState<LineItem[]>([]);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [notes, setNotes] = useState("");
  const [termsAndConditions, setTermsAndConditions] = useState(
    "1. 50% advance payment required to start the project.\n2. Balance payment upon project completion.\n3. Prices are valid for 30 days from quote date."
  );

  const { data: priceBookItems = [] } = useQuery<PriceBookItem[]>({
    queryKey: ["/api/price-book"],
    queryFn: async () => {
      const response = await fetch("/api/price-book");
      if (!response.ok) throw new Error("Failed to fetch");
      const data: ApiPriceBookItem[] = await response.json();
      return data.map(mapApiToLocal);
    },
  });

  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);

  const handlePrint = () => {
    window.print();
  };

  const handleSelectFromPriceBook = (item: PriceBookItem) => {
    const newItem: LineItem = {
      id: Math.random().toString(36).substring(2, 9),
      name: item.name,
      description: item.description,
      quantity: 1,
      unitPrice: item.unitPrice,
      amount: item.unitPrice,
    };
    setLineItems([...lineItems, newItem]);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-b print:hidden">
        <h1 className="text-xl font-semibold tracking-tight">Create Quote</h1>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setShowPreview(!showPreview)}
            className="hidden lg:flex"
            data-testid="button-toggle-preview"
          >
            {showPreview ? (
              <>
                <EyeOff className="h-4 w-4 mr-2" />
                Hide Preview
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 mr-2" />
                Show Preview
              </>
            )}
          </Button>
          <Button onClick={handlePrint} data-testid="button-print-quote">
            <Printer className="h-4 w-4 mr-2" />
            Print / Download PDF
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden flex print:block">
        {/* Form Panel */}
        <div className={`flex-1 overflow-y-auto p-6 space-y-6 print:hidden ${showPreview ? "lg:w-1/2" : "w-full"}`}>
          {/* Quote Metadata */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Quote Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quoteNumber">Quote Number</Label>
                  <Input
                    id="quoteNumber"
                    value={quoteNumber}
                    onChange={(e) => setQuoteNumber(e.target.value)}
                    placeholder="QT-2024-001"
                    data-testid="input-quote-number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quoteDate">Date</Label>
                  <Input
                    id="quoteDate"
                    type="date"
                    value={quoteDate}
                    onChange={(e) => setQuoteDate(e.target.value)}
                    data-testid="input-quote-date"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="validUntil">Valid Until</Label>
                  <Input
                    id="validUntil"
                    type="date"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                    data-testid="input-valid-until"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="seller" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="seller" data-testid="tab-seller">Seller Details</TabsTrigger>
              <TabsTrigger value="customer" data-testid="tab-customer">Customer Details</TabsTrigger>
            </TabsList>
            <TabsContent value="seller" className="mt-4">
              <CompanyDetailsForm details={company} onChange={setCompany} />
            </TabsContent>
            <TabsContent value="customer" className="mt-4">
              <CustomerDetailsForm details={customer} onChange={setCustomer} />
            </TabsContent>
          </Tabs>

          {/* Line Items */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Line Items</CardTitle>
            </CardHeader>
            <CardContent>
              <LineItemsTable
                items={lineItems}
                onItemsChange={setLineItems}
                onOpenPriceBook={() => setPriceBookOpen(true)}
              />
            </CardContent>
          </Card>

          {/* Summary */}
          <div className="lg:max-w-sm lg:ml-auto">
            <QuoteSummary
              subtotal={subtotal}
              discountPercent={discountPercent}
              onDiscountChange={setDiscountPercent}
              gstRate={18}
            />
          </div>

          {/* Notes & Terms */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Notes & Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any additional notes for the customer..."
                  rows={2}
                  data-testid="input-notes"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="terms">Terms & Conditions</Label>
                <Textarea
                  id="terms"
                  value={termsAndConditions}
                  onChange={(e) => setTermsAndConditions(e.target.value)}
                  placeholder="Terms and conditions..."
                  rows={4}
                  data-testid="input-terms"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview Panel */}
        {showPreview && (
          <div className="hidden lg:block lg:w-1/2 border-l bg-muted/30 overflow-y-auto print:block print:w-full print:border-none print:bg-white">
            <div className="p-6 print:p-0">
              <QuotePreview
                ref={previewRef}
                quoteNumber={quoteNumber}
                date={quoteDate}
                validUntil={validUntil}
                company={company}
                customer={customer}
                lineItems={lineItems}
                discountPercent={discountPercent}
                gstRate={18}
                notes={notes}
                termsAndConditions={termsAndConditions}
              />
            </div>
          </div>
        )}
      </div>

      {/* Price Book Modal */}
      <PriceBookModal
        open={priceBookOpen}
        onOpenChange={setPriceBookOpen}
        items={priceBookItems}
        onSelectItem={handleSelectFromPriceBook}
      />

      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          [data-testid="quote-preview"],
          [data-testid="quote-preview"] * {
            visibility: visible;
          }
          [data-testid="quote-preview"] {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
