import { DollarSign, Users, CreditCard, Activity } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { RecentSales } from "@/components/dashboard/recent-sales";
import { dashboardStats } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
            <h2 className="text-3xl font-bold tracking-tight font-headline">Painel de Controle</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard 
                title="Receita Total" 
                value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(dashboardStats.totalRevenue)}
                description="+20.1% do último mês"
                Icon={DollarSign}
            />
            <StatCard 
                title="Clientes" 
                value={`+${dashboardStats.subscriptions.toLocaleString('pt-BR')}`} 
                description="+180.1% do último mês"
                Icon={Users}
            />
            <StatCard 
                title="Vendas" 
                value={`+${dashboardStats.sales.toLocaleString('pt-BR')}`}
                description="+19% do último mês"
                Icon={CreditCard}
            />
            <StatCard 
                title="Pedidos Ativos" 
                value={`+${dashboardStats.activeNow}`} 
                description="+201 desde a última hora"
                Icon={Activity}
            />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="lg:col-span-4">
              <SalesChart />
            </div>
            <div className="lg:col-span-3">
              <RecentSales />
            </div>
        </div>
    </div>
  );
}
