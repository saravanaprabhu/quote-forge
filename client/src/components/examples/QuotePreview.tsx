import { QuotePreview } from "../QuotePreview";
import type { CompanyDetails, CustomerDetails, LineItem } from "@/lib/types";

export default function QuotePreviewExample() {
  // todo: remove mock functionality
  const company: CompanyDetails = {
    name: "TechSolutions Pvt Ltd",
    logoUrl: "",
    address: "123 Tech Park, Whitefield",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560066",
    gstin: "29AABCT1234P1ZS",
    email: "contact@techsolutions.in",
    phone: "+91 80 1234 5678",
  };

  const customer: CustomerDetails = {
    name: "ABC Industries",
    address: "456 Industrial Area",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    gstin: "27AABCA1234F1ZK",
  };

  const lineItems: LineItem[] = [
    {
      id: "1",
      name: "Website Development",
      description: "Full-stack web application with React and Node.js",
      quantity: 1,
      unitPrice: 150000,
      amount: 150000,
    },
    {
      id: "2",
      name: "Logo Design",
      description: "Brand identity package",
      quantity: 1,
      unitPrice: 25000,
      amount: 25000,
    },
    {
      id: "3",
      name: "SEO Package",
      description: "3-month SEO optimization",
      quantity: 3,
      unitPrice: 15000,
      amount: 45000,
    },
  ];

  const today = new Date().toISOString().split("T")[0];
  const validUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  return (
    <div className="bg-gray-100 p-4">
      <QuotePreview
        quoteNumber="QT-2024-001"
        date={today}
        validUntil={validUntil}
        company={company}
        customer={customer}
        lineItems={lineItems}
        discountPercent={5}
        gstRate={18}
        notes="Payment due within 30 days of invoice date."
        termsAndConditions="1. 50% advance payment required to start the project.\n2. Balance payment upon project completion.\n3. Prices are valid for 30 days from quote date."
      />
    </div>
  );
}
