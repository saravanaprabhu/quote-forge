import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Package, Loader2 } from "lucide-react";
import { PriceBookItemCard } from "@/components/PriceBookItemCard";
import { PriceBookItemForm } from "@/components/PriceBookItemForm";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { PriceBookItem } from "@/lib/types";

interface ApiPriceBookItem {
  id: string;
  name: string;
  description: string;
  unitPrice: string;
}

function mapApiToLocal(item: ApiPriceBookItem): PriceBookItem {
  return {
    id: item.id,
    name: item.name,
    description: item.description,
    unitPrice: parseFloat(item.unitPrice),
  };
}

export default function PriceBook() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PriceBookItem | null>(null);

  const { data: items = [], isLoading } = useQuery<PriceBookItem[]>({
    queryKey: ["/api/price-book"],
    queryFn: async () => {
      const response = await fetch("/api/price-book");
      if (!response.ok) throw new Error("Failed to fetch");
      const data: ApiPriceBookItem[] = await response.json();
      return data.map(mapApiToLocal);
    },
  });

  const createMutation = useMutation({
    mutationFn: async (item: Omit<PriceBookItem, "id">) => {
      return apiRequest("POST", "/api/price-book", {
        name: item.name,
        description: item.description,
        unitPrice: item.unitPrice.toString(),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/price-book"] });
      toast({ title: "Item added", description: "Price book item created successfully." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create item.", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...item }: { id: string } & Partial<Omit<PriceBookItem, "id">>) => {
      const body: Record<string, string> = {};
      if (item.name !== undefined) body.name = item.name;
      if (item.description !== undefined) body.description = item.description;
      if (item.unitPrice !== undefined) body.unitPrice = item.unitPrice.toString();
      
      return apiRequest("PATCH", `/api/price-book/${id}`, body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/price-book"] });
      toast({ title: "Item updated", description: "Price book item updated successfully." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update item.", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/price-book/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/price-book"] });
      toast({ title: "Item deleted", description: "Price book item removed." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete item.", variant: "destructive" });
    },
  });

  const filteredItems = items.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    setEditingItem(null);
    setFormOpen(true);
  };

  const handleEdit = (item: PriceBookItem) => {
    setEditingItem(item);
    setFormOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const handleSave = (itemData: Omit<PriceBookItem, "id"> & { id?: string }) => {
    if (itemData.id) {
      updateMutation.mutate({
        id: itemData.id,
        name: itemData.name,
        description: itemData.description,
        unitPrice: itemData.unitPrice,
      });
    } else {
      createMutation.mutate({
        name: itemData.name,
        description: itemData.description,
        unitPrice: itemData.unitPrice,
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Price Book</h1>
          <p className="text-muted-foreground">
            Manage your reusable products and services catalog
          </p>
        </div>
        <Button onClick={handleAdd} data-testid="button-add-pricebook-item">
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search products or services..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          data-testid="input-pricebook-search"
        />
      </div>

      {filteredItems.length === 0 ? (
        <div className="text-center py-16">
          <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-lg font-medium mb-1">No items found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery
              ? "Try a different search term"
              : "Add your first product or service to the price book"}
          </p>
          {!searchQuery && (
            <Button onClick={handleAdd}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Item
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <PriceBookItemCard
              key={item.id}
              item={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <PriceBookItemForm
        open={formOpen}
        onOpenChange={setFormOpen}
        item={editingItem}
        onSave={handleSave}
      />
    </div>
  );
}
