import { PriceBookItemCard } from "../PriceBookItemCard";
import type { PriceBookItem } from "@/lib/types";

export default function PriceBookItemCardExample() {
  // todo: remove mock functionality
  const item: PriceBookItem = {
    id: "1",
    name: "Website Development",
    description: "Full-stack web application development with React and Node.js backend",
    unitPrice: 150000,
  };

  return (
    <div className="max-w-sm">
      <PriceBookItemCard
        item={item}
        onEdit={(item) => console.log("Edit:", item)}
        onDelete={(id) => console.log("Delete:", id)}
      />
    </div>
  );
}
