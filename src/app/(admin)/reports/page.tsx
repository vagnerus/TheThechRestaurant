import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { RecentSales } from "@/components/dashboard/recent-sales";

export default function ReportsPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
            <h2 className="text-3xl font-bold tracking-tight font-headline">Relatórios</h2>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Relatórios de Vendas</CardTitle>
                <CardDescription>
                    Visualize o desempenho de suas vendas.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <div className="lg:col-span-4">
                        <SalesChart />
                    </div>
                    <div className="lg:col-span-3">
                        <RecentSales />
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}