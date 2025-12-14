import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { menuItems } from "@/lib/data";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

export default function PosPage() {
  const currentOrder = menuItems.slice(0, 3);
  const subtotal = currentOrder.reduce((sum, item) => sum + item.price, 0);
  const total = subtotal;

  return (
    <div className="flex-1 p-8 pt-6">
       <div className="flex items-center justify-between space-y-2 mb-4">
            <h2 className="text-3xl font-bold tracking-tight font-headline">Frente de Caixa</h2>
        </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Cardápio</CardTitle>
              <CardDescription>Selecione os itens para adicionar ao pedido.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {menuItems.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                   {item.image && (
                        <Image
                            src={item.image.imageUrl}
                            alt={item.name}
                            width={150}
                            height={100}
                            className="w-full h-24 object-cover"
                            data-ai-hint={item.image.imageHint}
                        />
                    )}
                  <CardContent className="p-2">
                    <h3 className="text-sm font-semibold truncate">{item.name}</h3>
                    <p className="text-xs text-muted-foreground">
                        {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(item.price)}
                    </p>
                    <Button size="sm" className="w-full mt-2">Adicionar</Button>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Pedido Atual</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentOrder.map((item) => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">x1</p>
                    </div>
                    <p className="font-medium">
                        {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(item.price)}
                    </p>
                  </div>
                ))}
                 {currentOrder.length === 0 && (
                    <p className="text-muted-foreground text-center">Nenhum item no pedido.</p>
                 )}
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
                <Separator />
                 <div className="w-full flex justify-between">
                    <span>Subtotal</span>
                    <span>{new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(subtotal)}</span>
                </div>
                <div className="w-full flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(total)}</span>
                </div>
              <Button className="w-full" size="lg">Finalizar Pedido</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}