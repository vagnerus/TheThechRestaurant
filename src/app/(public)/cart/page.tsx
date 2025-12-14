'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore } from '@/firebase';
import { addDoc, collection, doc, writeBatch } from 'firebase/firestore';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CartPage() {
    const { cart, removeItem, updateItemQuantity, clearCart, getCartTotal, getCartRestaurant } = useCart();
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const router = useRouter();

    const total = getCartTotal();
    const restaurantInfo = getCartRestaurant();

    const handleCheckout = async () => {
        if (!user) {
            toast({
                variant: 'destructive',
                title: 'Login Necessário',
                description: 'Você precisa fazer login para finalizar o pedido.',
            });
            router.push('/login');
            return;
        }

        if (cart.length === 0 || !restaurantInfo) {
            toast({
                variant: 'destructive',
                title: 'Carrinho Vazio',
                description: 'Adicione itens ao seu carrinho antes de finalizar.',
            });
            return;
        }

        try {
            const batch = writeBatch(firestore);
            
            // 1. Create the Order document
            const newOrderRef = doc(collection(firestore, 'orders'));
            const orderData = {
                id: newOrderRef.id,
                customerId: user.uid,
                restaurantId: restaurantInfo.id,
                orderDate: new Date().toISOString(),
                status: 'Pendente',
                totalAmount: total,
                paymentMethod: 'Cartão de Crédito', // Placeholder
            };
            batch.set(newOrderRef, orderData);

            // 2. Create OrderItem documents
            cart.forEach(item => {
                const newOrderItemRef = doc(collection(newOrderRef, 'orderItems'));
                const orderItemData = {
                    id: newOrderItemRef.id,
                    orderId: newOrderRef.id,
                    menuItemId: item.id,
                    quantity: item.quantity,
                    itemPrice: item.price,
                };
                batch.set(newOrderItemRef, orderItemData);
            });

            // 3. Commit the batch
            await batch.commit();

            toast({
                title: 'Pedido realizado com sucesso!',
                description: 'Você pode acompanhar o status na sua página de perfil.',
            });
            clearCart();
            router.push('/profile');
        } catch (error) {
            console.error("Error placing order: ", error);
            toast({
                variant: 'destructive',
                title: 'Erro ao finalizar o pedido',
                description: 'Ocorreu um problema ao processar seu pedido. Tente novamente.',
            });
        }
    };


    return (
        <div className="container mx-auto max-w-4xl py-8 md:py-12">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-8">Meu Carrinho</h1>
            {cart.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-xl text-muted-foreground mb-4">Seu carrinho está vazio.</p>
                    <Button asChild>
                        <Link href="/#restaurants">Ver Restaurantes</Link>
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                               <CardTitle>Itens do Pedido ({restaurantInfo?.name})</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <ul className="divide-y">
                                    {cart.map(item => {
                                        const itemImage = PlaceHolderImages.find(p => p.imageHint.includes(item.name.toLowerCase()));
                                        return(
                                        <li key={item.id} className="flex items-center gap-4 p-4">
                                            {itemImage && (
                                                <Image
                                                    src={itemImage.imageUrl}
                                                    alt={item.name}
                                                    width={64}
                                                    height={64}
                                                    className="rounded-md object-cover h-16 w-16"
                                                />
                                            )}
                                            <div className="flex-1">
                                                <p className="font-medium">{item.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateItemQuantity(item.id, item.quantity - 1)}>
                                                    <Minus className="h-4 w-4" />
                                                </Button>
                                                <span className="w-6 text-center">{item.quantity}</span>
                                                <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateItemQuantity(item.id, item.quantity + 1)}>
                                                    <Plus className="h-4 w-4" />
                                                </Button>
                                            </div>
                                            <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </li>
                                    )})}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle>Resumo do Pedido</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Taxa de Entrega</span>
                                    <span>Grátis</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}</span>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" size="lg" onClick={handleCheckout}>
                                    Finalizar Compra
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
}
