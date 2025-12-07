import { useState } from "react";
import { CompanyDetailsForm } from "../CompanyDetailsForm";
import type { CompanyDetails } from "@/lib/types";

export default function CompanyDetailsFormExample() {
  // todo: remove mock functionality
  const [details, setDetails] = useState<CompanyDetails>({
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

  return (
    <div className="max-w-2xl">
      <CompanyDetailsForm details={details} onChange={setDetails} />
    </div>
  );
}
