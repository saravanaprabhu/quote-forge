import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CustomerDetails } from "@/lib/types";

interface CustomerDetailsFormProps {
  details: CustomerDetails;
  onChange: (details: CustomerDetails) => void;
}

export function CustomerDetailsForm({ details, onChange }: CustomerDetailsFormProps) {
  const updateField = (field: keyof CustomerDetails, value: string) => {
    onChange({ ...details, [field]: value });
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Customer Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="customerName">Customer / Company Name</Label>
          <Input
            id="customerName"
            value={details.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Customer name or company"
            data-testid="input-customer-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="customerAddress">Address</Label>
          <Input
            id="customerAddress"
            value={details.address}
            onChange={(e) => updateField("address", e.target.value)}
            placeholder="Street address"
            data-testid="input-customer-address"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="customerCity">City</Label>
            <Input
              id="customerCity"
              value={details.city}
              onChange={(e) => updateField("city", e.target.value)}
              placeholder="City"
              data-testid="input-customer-city"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerState">State</Label>
            <Input
              id="customerState"
              value={details.state}
              onChange={(e) => updateField("state", e.target.value)}
              placeholder="State"
              data-testid="input-customer-state"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerPincode">Pincode</Label>
            <Input
              id="customerPincode"
              value={details.pincode}
              onChange={(e) => updateField("pincode", e.target.value)}
              placeholder="Pincode"
              data-testid="input-customer-pincode"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="customerGstin">GSTIN (Optional)</Label>
            <Input
              id="customerGstin"
              value={details.gstin || ""}
              onChange={(e) => updateField("gstin", e.target.value)}
              placeholder="Customer GSTIN"
              data-testid="input-customer-gstin"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerEmail">Email (Optional)</Label>
            <Input
              id="customerEmail"
              type="email"
              value={details.email || ""}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="customer@example.com"
              data-testid="input-customer-email"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="customerPhone">Phone (Optional)</Label>
          <Input
            id="customerPhone"
            value={details.phone || ""}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+91 98765 43210"
            data-testid="input-customer-phone"
          />
        </div>
      </CardContent>
    </Card>
  );
}
