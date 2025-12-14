import Image from "next/image";
import { notFound } from "next/navigation";
import { restaurants, menuCategories, menuItems } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function RestaurantPage({ params }: { params: { slug: string } }) {
  const restaurant = restaurants.find(r => r.slug === params.slug);
  const bannerImage = PlaceHolderImages.find(img => img.id === 'restaurant-banner');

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
            <p className="text-lg text-white/90 drop-shadow-md">{restaurant.cuisine}</p>
        </div>
      </section>

      <section className="container py-8 md:py-12">
        <Tabs defaultValue={menuCategories[0].id} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
            {menuCategories.map(category => (
                <TabsTrigger key={category.id} value={category.id}>{category.name}</TabsTrigger>
            ))}
          </TabsList>
            {menuCategories.map(category => (
                <TabsContent key={category.id} value={category.id}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                        {menuItems.filter(item => item.category === category.id).map(item => (
                            <Card key={item.id} className="flex flex-col">
                                <CardHeader className="flex-row gap-4 items-start p-4">
                                    <div className="flex-1">
                                        <CardTitle>{item.name}</CardTitle>
                                        <CardDescription>{item.description}</CardDescription>
                                    </div>
                                    {item.image && (
                                        <Image
                                            src={item.image.imageUrl}
                                            alt={item.name}
                                            width={80}
                                            height={80}
                                            className="rounded-md aspect-square object-cover"
                                            data-ai-hint={item.image.imageHint}
                                        />
                                    )}
                                </CardHeader>
                                <CardFooter className="flex justify-between items-center p-4 pt-0 mt-auto">
                                    <p className="font-semibold text-lg">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}</p>
                                    <Button size="sm">
                                        <Plus className="mr-2 h-4 w-4" /> Adicionar
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            ))}
        </Tabs>
      </section>
    </div>
  );
}
