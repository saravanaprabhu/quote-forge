import { useState } from "react";
import { PriceBookItemForm } from "../PriceBookItemForm";
import { Button } from "@/components/ui/button";
import type { PriceBookItem } from "@/lib/types";

export default function PriceBookItemFormExample() {
  const [open, setOpen] = useState(true);
  // todo: remove mock functionality
  const [editItem] = useState<PriceBookItem | null>({
    id: "1",
    name: "Website Development",
    description: "Full-stack web application",
    unitPrice: 150000,
  });

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Form</Button>
      <PriceBookItemForm
        open={open}
        onOpenChange={setOpen}
        item={editItem}
        onSave={(item) => console.log("Save:", item)}
      />
    </>
  );
}
