import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { recentSales } from "@/lib/data"

export function RecentSales() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Vendas Recentes</CardTitle>
        <CardDescription>
          Você fez {recentSales.length} vendas este mês.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {recentSales.map(sale => (
             <div key={sale.id} className="flex items-center">
                <Avatar className="h-9 w-9">
                  {sale.avatar && <AvatarImage src={sale.avatar.imageUrl} alt="Avatar" />}
                  <AvatarFallback>{sale.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">{sale.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {sale.email}
                  </p>
                </div>
                <div className="ml-auto font-medium">
                    +{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(sale.amount)}
                </div>
              </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
