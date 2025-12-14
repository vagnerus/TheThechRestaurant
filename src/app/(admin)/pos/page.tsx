'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { menuItems, type menuItems as MenuItemType } from "@/lib/data";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type OrderItem = (typeof MenuItemType)[0] & { quantity: number };

export default function PosPage() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const { toast } = useToast();

  const handleAddItem = (item: (typeof MenuItemType)[0]) => {
    setOrderItems((prevItems) => {
      const existingItem = prevItems.find((orderItem) => orderItem.id === item.id);
      if (existingItem) {
        return prevItems.map((orderItem) =>
          orderItem.id === item.id
            ? { ...orderItem, quantity: orderItem.quantity + 1 }
            : orderItem
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) {
      handleRemoveItem(itemId);
      return;
    }
    setOrderItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setOrderItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };
  
  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal;

  const handleFinalizeOrder = () => {
    if (orderItems.length === 0) {
      toast({
        variant: "destructive",
        title: "Pedido Vazio",
        description: "Adicione itens ao pedido antes de finalizar.",
      });
      return;
    }
    // Here you would typically handle the order submission to a backend
    console.log("Pedido Finalizado:", {
      items: orderItems,
      total,
    });
    
    toast({
        title: "Pedido Finalizado!",
        description: `Total de ${new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(total)}.`,
    });

    setOrderItems([]);
  }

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
                <Card key={item.id} className="overflow-hidden flex flex-col">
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
                  <CardContent className="p-2 flex flex-col flex-1">
                    <h3 className="text-sm font-semibold truncate flex-grow">{item.name}</h3>
                    <p className="text-xs text-muted-foreground">
                        {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(item.price)}
                    </p>
                    <Button size="sm" className="w-full mt-2" onClick={() => handleAddItem(item)}>Adicionar</Button>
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
            <CardContent className="min-h-[200px]">
              <div className="space-y-4">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm leading-tight">{item.name}</p>
                       <p className="font-medium text-muted-foreground text-sm">
                        {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(item.price)}
                    </p>
                    </div>
                    <div className="flex items-center gap-1">
                       <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>
                            <Minus className="h-3 w-3" />
                       </Button>
                       <span className="w-6 text-center text-sm">{item.quantity}</span>
                       <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>
                            <Plus className="h-3 w-3" />
                       </Button>
                       <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive/80 hover:text-destructive" onClick={() => handleRemoveItem(item.id)}>
                            <Trash2 className="h-3 w-3" />
                       </Button>
                    </div>
                  </div>
                ))}
                 {orderItems.length === 0 && (
                    <div className="h-full flex items-center justify-center">
                        <p className="text-muted-foreground text-center py-10">Nenhum item no pedido.</p>
                    </div>
                 )}
              </div>
            </CardContent>
             {orderItems.length > 0 && (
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
                  <Button className="w-full" size="lg" onClick={handleFinalizeOrder}>Finalizar Pedido</Button>
                </CardFooter>
             )}
          </Card>
        </div>
      </div>
    </div>
  );
}
