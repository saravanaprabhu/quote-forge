import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import type { PriceBookItem } from "@/lib/types";

interface PriceBookItemCardProps {
  item: PriceBookItem;
  onEdit: (item: PriceBookItem) => void;
  onDelete: (id: string) => void;
}

export function PriceBookItemCard({ item, onEdit, onDelete }: PriceBookItemCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <Card className="hover-elevate" data-testid={`card-pricebook-${item.id}`}>
      <CardContent className="p-4">
        <div className="flex flex-col h-full">
          <h4 className="font-medium text-base mb-1 line-clamp-1" data-testid={`text-pricebook-name-${item.id}`}>
            {item.name}
          </h4>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
            {item.description}
          </p>
          <div className="flex items-center justify-between gap-2 mt-auto">
            <span className="font-bold text-lg tabular-nums" data-testid={`text-pricebook-price-${item.id}`}>
              {formatCurrency(item.unitPrice)}
            </span>
            <div className="flex gap-1">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onEdit(item)}
                data-testid={`button-edit-${item.id}`}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onDelete(item.id)}
                data-testid={`button-delete-${item.id}`}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
