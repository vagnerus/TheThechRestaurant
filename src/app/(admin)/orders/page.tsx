'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from 'firebase/firestore';
import type { Order, Restaurant } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function OrdersPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const restaurantsQuery = useMemoFirebase(
        () => user ? query(collection(firestore, 'restaurants'), where('ownerId', '==', user.uid)) : null,
        [firestore, user]
    );
    const { data: restaurants, isLoading: isLoadingRestaurants } = useCollection<Restaurant>(restaurantsQuery);
    const restaurant = restaurants?.[0];

    const ordersQuery = useMemoFirebase(
        () => restaurant ? query(collection(firestore, 'orders'), where('restaurantId', '==', restaurant.id)) : null,
        [firestore, restaurant]
    );
    const { data: orders, isLoading: isLoadingOrders } = useCollection<Order>(ordersQuery);

    const isLoading = isUserLoading || isLoadingRestaurants || isLoadingOrders;

    if (isLoading) {
        return (
            <div className="flex-1 space-y-4 p-8 pt-6">
                 <div className="flex items-center justify-between space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight font-headline">
                    Pedidos
                    </h2>
                </div>
                <Card>
                    <CardHeader>
                        <Skeleton className="h-6 w-48 mb-2" />
                        <Skeleton className="h-4 w-64" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-64 w-full" />
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (!restaurant) {
      return (
          <div className="flex-1 space-y-4 p-8 pt-6">
            <h2 className="text-2xl font-bold">Nenhum restaurante encontrado.</h2>
            <p className="text-muted-foreground">
                Parece que você ainda não cadastrou um restaurante.
            </p>
          </div>
      )
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Pedidos
        </h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Gerenciamento de Pedidos</CardTitle>
          <CardDescription>
            Visualize e gerencie os pedidos recebidos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pedido</TableHead>
                <TableHead>Cliente ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders && orders.length > 0 ? orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">#{order.id.substring(0, 7)}</TableCell>
                  <TableCell className="font-medium text-muted-foreground">{order.customerId.substring(0,7)}...</TableCell>
                  <TableCell>
                    <Badge variant={order.status === "Entregue" ? "default" : "secondary"}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(order.orderDate).toLocaleDateString('pt-BR')}</TableCell>
                  <TableCell className="text-right">
                    {new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(order.totalAmount)}
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">
                        Nenhum pedido encontrado.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
