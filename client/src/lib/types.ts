export interface LineItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface PriceBookItem {
  id: string;
  name: string;
  description: string;
  unitPrice: number;
}

export interface CompanyDetails {
  name: string;
  logoUrl: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin: string;
  email: string;
  phone: string;
}

export interface CustomerDetails {
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin?: string;
  email?: string;
  phone?: string;
}

export interface Quote {
  id: string;
  quoteNumber: string;
  date: string;
  validUntil: string;
  company: CompanyDetails;
  customer: CustomerDetails;
  lineItems: LineItem[];
  discountPercent: number;
  notes?: string;
  termsAndConditions?: string;
}

export interface QuoteSummaryData {
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  taxableValue: number;
  gstRate: number;
  gstAmount: number;
  grandTotal: number;
}
