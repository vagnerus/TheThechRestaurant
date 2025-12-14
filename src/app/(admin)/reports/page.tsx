import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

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
                    Página em construção. Em breve você poderá visualizar seus relatórios aqui.
                </CardDescription>
            </CardHeader>
        </Card>
    </div>
  );
}
