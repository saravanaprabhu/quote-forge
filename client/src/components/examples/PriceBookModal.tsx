import { useState } from "react";
import { PriceBookModal } from "../PriceBookModal";
import { Button } from "@/components/ui/button";
import type { PriceBookItem } from "@/lib/types";

export default function PriceBookModalExample() {
  const [open, setOpen] = useState(true);

  // todo: remove mock functionality
  const mockItems: PriceBookItem[] = [
    {
      id: "1",
      name: "Website Development",
      description: "Full-stack web application development with React and Node.js",
      unitPrice: 150000,
    },
    {
      id: "2",
      name: "Mobile App Development",
      description: "Cross-platform mobile app with React Native",
      unitPrice: 200000,
    },
    {
      id: "3",
      name: "Logo Design",
      description: "Brand identity package including logo variations",
      unitPrice: 25000,
    },
    {
      id: "4",
      name: "SEO Package",
      description: "3-month SEO optimization and keyword research",
      unitPrice: 45000,
    },
    {
      id: "5",
      name: "Content Writing",
      description: "10 blog posts with keyword optimization",
      unitPrice: 15000,
    },
    {
      id: "6",
      name: "Social Media Management",
      description: "Monthly social media management package",
      unitPrice: 20000,
    },
  ];

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Price Book</Button>
      <PriceBookModal
        open={open}
        onOpenChange={setOpen}
        items={mockItems}
        onSelectItem={(item) => console.log("Selected:", item)}
      />
    </>
  );
}
