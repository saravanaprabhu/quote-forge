import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Package } from "lucide-react";
import { PriceBookItemCard } from "@/components/PriceBookItemCard";
import { PriceBookItemForm } from "@/components/PriceBookItemForm";
import type { PriceBookItem } from "@/lib/types";

export default function PriceBook() {
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PriceBookItem | null>(null);

  // todo: remove mock functionality
  const [items, setItems] = useState<PriceBookItem[]>([
    {
      id: "1",
      name: "Website Development",
      description: "Full-stack web application development with React and Node.js backend",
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
      description: "Brand identity package including logo variations and guidelines",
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
    {
      id: "7",
      name: "UI/UX Design",
      description: "Complete user interface and experience design",
      unitPrice: 75000,
    },
    {
      id: "8",
      name: "Cloud Hosting Setup",
      description: "AWS/GCP cloud infrastructure setup and configuration",
      unitPrice: 35000,
    },
  ]);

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
    setItems(items.filter((item) => item.id !== id));
  };

  const handleSave = (itemData: Omit<PriceBookItem, "id"> & { id?: string }) => {
    if (itemData.id) {
      setItems(
        items.map((item) =>
          item.id === itemData.id ? { ...item, ...itemData } : item
        )
      );
    } else {
      const newItem: PriceBookItem = {
        ...itemData,
        id: Math.random().toString(36).substring(2, 9),
      };
      setItems([...items, newItem]);
    }
  };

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
