import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, Package } from "lucide-react";
import type { LineItem } from "@/lib/types";

interface LineItemsTableProps {
  items: LineItem[];
  onItemsChange: (items: LineItem[]) => void;
  onOpenPriceBook: () => void;
}

export function LineItemsTable({ items, onItemsChange, onOpenPriceBook }: LineItemsTableProps) {
  const generateId = () => Math.random().toString(36).substring(2, 9);

  const addNewItem = () => {
    const newItem: LineItem = {
      id: generateId(),
      name: "",
      description: "",
      quantity: 1,
      unitPrice: 0,
      amount: 0,
    };
    onItemsChange([...items, newItem]);
  };

  const updateItem = (id: string, field: keyof LineItem, value: string | number) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === "quantity" || field === "unitPrice") {
          updatedItem.amount = updatedItem.quantity * updatedItem.unitPrice;
        }
        return updatedItem;
      }
      return item;
    });
    onItemsChange(updated);
  };

  const removeItem = (id: string) => {
    onItemsChange(items.filter((item) => item.id !== id));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full" data-testid="table-line-items">
          <thead>
            <tr className="border-b-2 text-left">
              <th className="pb-3 font-medium text-sm text-muted-foreground">Item Name</th>
              <th className="pb-3 font-medium text-sm text-muted-foreground">Description</th>
              <th className="pb-3 font-medium text-sm text-muted-foreground w-24 text-right">Qty</th>
              <th className="pb-3 font-medium text-sm text-muted-foreground w-32 text-right">Unit Price</th>
              <th className="pb-3 font-medium text-sm text-muted-foreground w-32 text-right">Amount</th>
              <th className="pb-3 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={item.id} className="border-b" data-testid={`row-line-item-${index}`}>
                <td className="py-3 pr-2">
                  <Input
                    value={item.name}
                    onChange={(e) => updateItem(item.id, "name", e.target.value)}
                    placeholder="Item name"
                    className="w-full"
                    data-testid={`input-item-name-${index}`}
                  />
                </td>
                <td className="py-3 pr-2">
                  <Input
                    value={item.description}
                    onChange={(e) => updateItem(item.id, "description", e.target.value)}
                    placeholder="Description"
                    className="w-full"
                    data-testid={`input-item-description-${index}`}
                  />
                </td>
                <td className="py-3 pr-2">
                  <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateItem(item.id, "quantity", parseFloat(e.target.value) || 0)}
                    min={0}
                    className="w-full text-right tabular-nums"
                    data-testid={`input-item-qty-${index}`}
                  />
                </td>
                <td className="py-3 pr-2">
                  <Input
                    type="number"
                    value={item.unitPrice}
                    onChange={(e) => updateItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                    min={0}
                    step={0.01}
                    className="w-full text-right tabular-nums"
                    data-testid={`input-item-price-${index}`}
                  />
                </td>
                <td className="py-3 pr-2 text-right font-medium tabular-nums" data-testid={`text-item-amount-${index}`}>
                  {formatCurrency(item.amount)}
                </td>
                <td className="py-3">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeItem(item.id)}
                    data-testid={`button-remove-item-${index}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {items.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>No items added yet</p>
          <p className="text-sm">Add items manually or from your Price Book</p>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <Button onClick={addNewItem} variant="outline" data-testid="button-add-item">
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
        <Button onClick={onOpenPriceBook} variant="secondary" data-testid="button-open-price-book">
          <Package className="h-4 w-4 mr-2" />
          From Price Book
        </Button>
      </div>
    </div>
  );
}
