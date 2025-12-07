import { useState } from "react";
import { CustomerDetailsForm } from "../CustomerDetailsForm";
import type { CustomerDetails } from "@/lib/types";

export default function CustomerDetailsFormExample() {
  // todo: remove mock functionality
  const [details, setDetails] = useState<CustomerDetails>({
    name: "ABC Industries",
    address: "456 Industrial Area",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    gstin: "27AABCA1234F1ZK",
    email: "procurement@abcindustries.com",
    phone: "+91 22 2345 6789",
  });

  return (
    <div className="max-w-2xl">
      <CustomerDetailsForm details={details} onChange={setDetails} />
    </div>
  );
}
