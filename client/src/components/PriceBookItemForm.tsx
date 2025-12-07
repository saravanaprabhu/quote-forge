import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { PriceBookItem } from "@/lib/types";

interface PriceBookItemFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: PriceBookItem | null;
  onSave: (item: Omit<PriceBookItem, "id"> & { id?: string }) => void;
}

export function PriceBookItemForm({
  open,
  onOpenChange,
  item,
  onSave,
}: PriceBookItemFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [unitPrice, setUnitPrice] = useState(0);

  useEffect(() => {
    if (item) {
      setName(item.name);
      setDescription(item.description);
      setUnitPrice(item.unitPrice);
    } else {
      setName("");
      setDescription("");
      setUnitPrice(0);
    }
  }, [item, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: item?.id,
      name,
      description,
      unitPrice,
    });
    onOpenChange(false);
  };

  const isEditing = !!item;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Item" : "Add New Item"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="itemName">Item Name</Label>
            <Input
              id="itemName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Product or service name"
              required
              data-testid="input-pricebook-name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="itemDescription">Description</Label>
            <Textarea
              id="itemDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description"
              rows={3}
              data-testid="input-pricebook-description"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="itemPrice">Unit Price (INR)</Label>
            <Input
              id="itemPrice"
              type="number"
              value={unitPrice}
              onChange={(e) => setUnitPrice(parseFloat(e.target.value) || 0)}
              min={0}
              step={0.01}
              required
              className="tabular-nums"
              data-testid="input-pricebook-price"
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" data-testid="button-save-pricebook-item">
              {isEditing ? "Update" : "Add Item"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
