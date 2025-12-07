import { useState } from "react";
import { LineItemsTable } from "../LineItemsTable";
import type { LineItem } from "@/lib/types";

export default function LineItemsTableExample() {
  // todo: remove mock functionality
  const [items, setItems] = useState<LineItem[]>([
    {
      id: "1",
      name: "Website Development",
      description: "Full-stack web application",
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
  ]);

  return (
    <LineItemsTable
      items={items}
      onItemsChange={setItems}
      onOpenPriceBook={() => console.log("Open price book clicked")}
    />
  );
}
