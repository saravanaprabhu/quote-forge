import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { CompanyDetails } from "@/lib/types";

export default function Settings() {
  const { toast } = useToast();

  // todo: remove mock functionality
  const [company, setCompany] = useState<CompanyDetails>({
    name: "TechSolutions Pvt Ltd",
    logoUrl: "",
    address: "123 Tech Park, Whitefield",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560066",
    gstin: "29AABCT1234P1ZS",
    email: "contact@techsolutions.in",
    phone: "+91 80 1234 5678",
  });

  const [defaultTerms, setDefaultTerms] = useState(
    "1. 50% advance payment required to start the project.\n2. Balance payment upon project completion.\n3. Prices are valid for 30 days from quote date."
  );

  const [gstRate, setGstRate] = useState(18);

  const updateField = (field: keyof CompanyDetails, value: string) => {
    setCompany({ ...company, [field]: value });
  };

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your company settings have been updated.",
    });
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Configure your company details and quote defaults
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Company Information</CardTitle>
          <CardDescription>
            This information will appear on all your quotes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="settingsCompanyName">Company Name</Label>
              <Input
                id="settingsCompanyName"
                value={company.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Your Company Name"
                data-testid="input-settings-company-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="settingsLogoUrl">Logo URL</Label>
              <Input
                id="settingsLogoUrl"
                value={company.logoUrl}
                onChange={(e) => updateField("logoUrl", e.target.value)}
                placeholder="https://example.com/logo.png"
                data-testid="input-settings-logo-url"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="settingsAddress">Address</Label>
            <Input
              id="settingsAddress"
              value={company.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="Street address"
              data-testid="input-settings-address"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="settingsCity">City</Label>
              <Input
                id="settingsCity"
                value={company.city}
                onChange={(e) => updateField("city", e.target.value)}
                placeholder="City"
                data-testid="input-settings-city"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="settingsState">State</Label>
              <Input
                id="settingsState"
                value={company.state}
                onChange={(e) => updateField("state", e.target.value)}
                placeholder="State"
                data-testid="input-settings-state"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="settingsPincode">Pincode</Label>
              <Input
                id="settingsPincode"
                value={company.pincode}
                onChange={(e) => updateField("pincode", e.target.value)}
                placeholder="Pincode"
                data-testid="input-settings-pincode"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="settingsGstin">GSTIN</Label>
              <Input
                id="settingsGstin"
                value={company.gstin}
                onChange={(e) => updateField("gstin", e.target.value)}
                placeholder="22AAAAA0000A1Z5"
                data-testid="input-settings-gstin"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="settingsEmail">Email</Label>
              <Input
                id="settingsEmail"
                type="email"
                value={company.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="company@example.com"
                data-testid="input-settings-email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="settingsPhone">Phone</Label>
            <Input
              id="settingsPhone"
              value={company.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+91 98765 43210"
              data-testid="input-settings-phone"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quote Defaults</CardTitle>
          <CardDescription>
            Default settings for new quotes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="defaultGst">Default GST Rate (%)</Label>
            <Input
              id="defaultGst"
              type="number"
              value={gstRate}
              onChange={(e) => setGstRate(parseFloat(e.target.value) || 18)}
              min={0}
              max={100}
              className="max-w-32 tabular-nums"
              data-testid="input-settings-gst-rate"
            />
            <p className="text-xs text-muted-foreground">
              Standard GST rates in India: 5%, 12%, 18%, 28%
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="defaultTerms">Default Terms & Conditions</Label>
            <Textarea
              id="defaultTerms"
              value={defaultTerms}
              onChange={(e) => setDefaultTerms(e.target.value)}
              placeholder="Terms and conditions..."
              rows={5}
              data-testid="input-settings-terms"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} data-testid="button-save-settings">
          Save Settings
        </Button>
      </div>
    </div>
  );
}
