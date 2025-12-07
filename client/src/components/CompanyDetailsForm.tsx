import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CompanyDetails } from "@/lib/types";

interface CompanyDetailsFormProps {
  details: CompanyDetails;
  onChange: (details: CompanyDetails) => void;
}

export function CompanyDetailsForm({ details, onChange }: CompanyDetailsFormProps) {
  const updateField = (field: keyof CompanyDetails, value: string) => {
    onChange({ ...details, [field]: value });
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Seller Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              value={details.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Your Company Name"
              data-testid="input-company-name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="logoUrl">Logo URL</Label>
            <Input
              id="logoUrl"
              value={details.logoUrl}
              onChange={(e) => updateField("logoUrl", e.target.value)}
              placeholder="https://example.com/logo.png"
              data-testid="input-logo-url"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            value={details.address}
            onChange={(e) => updateField("address", e.target.value)}
            placeholder="Street address"
            data-testid="input-company-address"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              value={details.city}
              onChange={(e) => updateField("city", e.target.value)}
              placeholder="City"
              data-testid="input-company-city"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="state">State</Label>
            <Input
              id="state"
              value={details.state}
              onChange={(e) => updateField("state", e.target.value)}
              placeholder="State"
              data-testid="input-company-state"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pincode">Pincode</Label>
            <Input
              id="pincode"
              value={details.pincode}
              onChange={(e) => updateField("pincode", e.target.value)}
              placeholder="Pincode"
              data-testid="input-company-pincode"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="gstin">GSTIN</Label>
            <Input
              id="gstin"
              value={details.gstin}
              onChange={(e) => updateField("gstin", e.target.value)}
              placeholder="22AAAAA0000A1Z5"
              data-testid="input-company-gstin"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="companyEmail">Email</Label>
            <Input
              id="companyEmail"
              type="email"
              value={details.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="company@example.com"
              data-testid="input-company-email"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="companyPhone">Phone</Label>
          <Input
            id="companyPhone"
            value={details.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+91 98765 43210"
            data-testid="input-company-phone"
          />
        </div>
      </CardContent>
    </Card>
  );
}
