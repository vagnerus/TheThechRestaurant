'use client'
import Image from "next/image";
import { notFound } from "next/navigation";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useCollection, useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, doc, query, where } from "firebase/firestore";
import type { Restaurant, MenuCategory, MenuItem } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";

function MenuTabs({ restaurantId, restaurantName }: { restaurantId: string, restaurantName: string }) {
    const firestore = useFirestore();
    const { toast } = useToast();
    const { addItem } = useCart();

    const categoriesQuery = useMemoFirebase(() => 
        query(collection(firestore, 'restaurants', restaurantId, 'menuCategories')), 
        [firestore, restaurantId]
    );
    const { data: categories, isLoading: isLoadingCategories } = useCollection<MenuCategory>(categoriesQuery);

    const menuItemsQuery = useMemoFirebase(() => 
        query(collection(firestore, 'restaurants', restaurantId, 'menuItems')), 
        [firestore, restaurantId]
    );
    const { data: menuItems, isLoading: isLoadingItems } = useCollection<MenuItem>(menuItemsQuery);

    const handleAddItem = (item: MenuItem) => {
        addItem({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1,
            restaurantId: restaurantId,
            restaurantName: restaurantName,
            imageUrl: item.imageUrl
        });
        toast({
            title: `${item.name} adicionado!`,
            description: "Seu item foi adicionado ao carrinho.",
        });
    }

    if (isLoadingCategories || isLoadingItems) {
        return (
             <div className="w-full">
                <Skeleton className="h-10 w-full mb-6" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                    {[...Array(6)].map((_, i) => (
                        <Card key={i} className="flex flex-col">
                           <CardHeader className="flex-row gap-4 items-start p-4">
                                <div className="flex-1 space-y-2">
                                    <Skeleton className="h-5 w-3/4" />
                                    <Skeleton className="h-4 w-full" />
                                </div>
                                <Skeleton className="h-20 w-20 rounded-md" />
                            </CardHeader>
                            <CardFooter className="flex justify-between items-center p-4 pt-0 mt-auto">
                                <Skeleton className="h-6 w-1/4" />
                                <Skeleton className="h-9 w-1/3" />
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        )
    }

    if (!categories || categories.length === 0) {
        return <p>Nenhuma categoria de cardápio encontrada.</p>
    }

    return (
        <Tabs defaultValue={categories[0].id} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
            {categories.map(category => (
                <TabsTrigger key={category.id} value={category.id}>{category.name}</TabsTrigger>
            ))}
          </TabsList>
            {categories.map(category => (
                <TabsContent key={category.id} value={category.id}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                        {menuItems?.filter(item => item.categoryId === category.id).map(item => {
                            const itemImage = PlaceHolderImages.find(p => p.imageHint.includes(item.name.toLowerCase()));
                            return (
                                <Card key={item.id} className="flex flex-col">
                                    <CardHeader className="flex-row gap-4 items-start p-4">
                                        <div className="flex-1">
                                            <CardTitle>{item.name}</CardTitle>
                                            <CardDescription>{item.description}</CardDescription>
                                        </div>
                                        {itemImage && (
                                            <Image
                                                src={itemImage.imageUrl}
                                                alt={item.name}
                                                width={80}
                                                height={80}
                                                className="rounded-md aspect-square object-cover"
                                                data-ai-hint={itemImage.imageHint}
                                            />
                                        )}
                                    </CardHeader>
                                    <CardFooter className="flex justify-between items-center p-4 pt-0 mt-auto">
                                        <p className="font-semibold text-lg">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}</p>
                                        <Button size="sm" onClick={() => handleAddItem(item)}>
                                            <Plus className="mr-2 h-4 w-4" /> Adicionar
                                        </Button>
                                    </CardFooter>
                                </Card>
                            )
                        })}
                    </div>
                </TabsContent>
            ))}
        </Tabs>
    )
}

export default function RestaurantPage(props: any) {
    const { params } = props as { params: { slug: string } };
    const firestore = useFirestore();
  const restaurantRef = useMemoFirebase(() => doc(firestore, 'restaurants', params.slug), [firestore, params.slug]);
  const { data: restaurant, isLoading } = useDoc<Restaurant>(restaurantRef);

  const bannerImage = PlaceHolderImages.find(img => img.id === 'restaurant-banner');

  if (isLoading) {
    return (
        <div>
            <section className="relative w-full h-64 md:h-80 bg-muted">
                 <div className="relative container h-full flex flex-col justify-end pb-8">
                    <Skeleton className="h-14 w-1/2 mb-2" />
                    <Skeleton className="h-6 w-1/4" />
                </div>
            </section>
            <section className="container py-8 md:py-12">
                 <div className="w-full">
                    <Skeleton className="h-10 w-full mb-6" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                        {[...Array(6)].map((_, i) => (
                           <Card key={i} className="flex flex-col">
                               <CardHeader className="flex-row gap-4 items-start p-4">
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-5 w-3/4" />
                                        <Skeleton className="h-4 w-full" />
                                    </div>
                                    <Skeleton className="h-20 w-20 rounded-md" />
                                </CardHeader>
                                <CardFooter className="flex justify-between items-center p-4 pt-0 mt-auto">
                                    <Skeleton className="h-6 w-1/4" />
                                    <Skeleton className="h-9 w-1/3" />
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
  }

  if (!restaurant) {
    notFound();
  }

  return (
    <div>
      <section className="relative w-full h-64 md:h-80">
        {bannerImage && (
            <Image
                src={bannerImage.imageUrl}
                alt={bannerImage.description}
                fill
                className="object-cover"
                data-ai-hint={bannerImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container h-full flex flex-col justify-end pb-8">
            <h1 className="font-headline text-4xl md:text-6xl font-bold text-white drop-shadow-lg">{restaurant.name}</h1>
            <p className="text-lg text-white/90 drop-shadow-md">{restaurant.description}</p>
        </div>
      </section>

      <section className="container py-8 md:py-12">
        <MenuTabs restaurantId={restaurant.id} restaurantName={restaurant.name} />
      </section>
    </div>
  );
}
