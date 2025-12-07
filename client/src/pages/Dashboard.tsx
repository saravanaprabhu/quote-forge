import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Package, TrendingUp, IndianRupee } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  // todo: remove mock functionality
  const stats = {
    totalQuotes: 24,
    totalValue: 2450000,
    priceBookItems: 15,
    thisMonth: 8,
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your quote overview.</p>
        </div>
        <Link href="/quote/new">
          <Button data-testid="button-create-quote">
            <FileText className="h-4 w-4 mr-2" />
            Create New Quote
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card data-testid="card-stat-total-quotes">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Quotes
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums" data-testid="text-total-quotes">
              {stats.totalQuotes}
            </div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-total-value">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Value
            </CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums" data-testid="text-total-value">
              {formatCurrency(stats.totalValue)}
            </div>
            <p className="text-xs text-muted-foreground">Quoted amount</p>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-this-month">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              This Month
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums" data-testid="text-this-month">
              {stats.thisMonth}
            </div>
            <p className="text-xs text-muted-foreground">Quotes created</p>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-price-book">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Price Book Items
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums" data-testid="text-price-book-items">
              {stats.priceBookItems}
            </div>
            <p className="text-xs text-muted-foreground">Products/services</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/quote/new" className="block">
              <Button variant="outline" className="w-full justify-start" data-testid="button-quick-new-quote">
                <FileText className="h-4 w-4 mr-3" />
                Create a New Quote
              </Button>
            </Link>
            <Link href="/price-book" className="block">
              <Button variant="outline" className="w-full justify-start" data-testid="button-quick-price-book">
                <Package className="h-4 w-4 mr-3" />
                Manage Price Book
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">GST Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Standard GST Rate</span>
                <span className="font-medium">18%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax Type</span>
                <span className="font-medium">IGST/CGST+SGST</span>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                All quotes are generated with GST compliance for the Indian market.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
