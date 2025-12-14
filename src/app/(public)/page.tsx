'use client';
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, UtensilsCrossed, ShoppingBasket, Bike } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import type { Restaurant } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

function FeaturedRestaurants() {
    const firestore = useFirestore();
    const restaurantsQuery = useMemoFirebase(
        () => query(collection(firestore, "restaurants"), limit(6)), 
        [firestore]
    );
    const { data: restaurants, isLoading } = useCollection<Restaurant>(restaurantsQuery);

    if (isLoading) {
        return (
            <div className="mx-auto grid max-w-5xl gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:max-w-none">
                {[...Array(3)].map((_, i) => (
                    <Card key={i}>
                        <Skeleton className="h-48 w-full" />
                        <CardContent className="p-4">
                            <Skeleton className="h-6 w-3/4 mb-2" />
                            <Skeleton className="h-4 w-1/2 mb-4" />
                            <Skeleton className="h-10 w-full" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        )
    }
    
    if (!restaurants || restaurants.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground">
                <p>Nenhum restaurante disponível no momento.</p>
            </div>
        )
    }


    return (
        <div className="mx-auto grid max-w-5xl gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:max-w-none">
          {restaurants?.map(restaurant => {
            const restaurantImage = PlaceHolderImages.find(p => p.imageHint.includes(restaurant.name.toLowerCase()));
            const rating = (Math.random() * (5 - 4) + 4).toFixed(1);

            return (
            <Card key={restaurant.id} className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
              <Link href={`/restaurants/${restaurant.id}`}>
                <CardHeader className="p-0">
                  {restaurantImage && (
                     <Image
                        src={restaurantImage.imageUrl}
                        alt={restaurant.name}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover"
                        data-ai-hint={restaurantImage.imageHint}
                     />
                  )}
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle className="text-xl font-bold">{restaurant.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{restaurant.description}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-semibold text-primary">{rating} ★</span>
                    <span className="text-xs text-muted-foreground">(+500 avaliações)</span>
                  </div>
                   <Button className="w-full mt-4">Ver Cardápio</Button>
                </CardContent>
              </Link>
            </Card>
          )})}
        </div>
    )
}


export default function HomePage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="container relative px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-primary-foreground drop-shadow-lg">
                Seu Próximo Sabor Favorito, a Um Clique
              </h1>
              <p className="mx-auto max-w-[700px] text-primary-foreground/90 md:text-xl drop-shadow-md">
                Descubra e peça dos melhores restaurantes locais. Rápido, fácil e delicioso.
              </p>
              <Button size="lg" asChild>
                <Link href="#restaurants">
                  Ver Restaurantes <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Como Funciona</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Pedir sua comida favorita nunca foi tão fácil. Apenas 3 passos simples.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-3 md:gap-12 lg:max-w-none lg:grid-cols-3 pt-12">
              <div className="grid gap-1 text-center">
                <UtensilsCrossed className="h-12 w-12 mx-auto text-primary" />
                <h3 className="text-lg font-bold">Escolha um Restaurante</h3>
                <p className="text-sm text-muted-foreground">Navegue por uma variedade de restaurantes e cozinhas perto de você.</p>
              </div>
              <div className="grid gap-1 text-center">
                <ShoppingBasket className="h-12 w-12 mx-auto text-primary" />
                <h3 className="text-lg font-bold">Faça seu Pedido</h3>
                <p className="text-sm text-muted-foreground">Selecione seus pratos, personalize seu pedido e finalize a compra com segurança.</p>
              </div>
              <div className="grid gap-1 text-center">
                <Bike className="h-12 w-12 mx-auto text-primary" />
                <h3 className="text-lg font-bold">Receba e Aproveite</h3>
                <p className="text-sm text-muted-foreground">Sua comida é preparada e entregue quentinha na sua porta.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="restaurants" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Restaurantes em Destaque</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Explore os favoritos da nossa comunidade e descubra novos lugares incríveis.
                </p>
              </div>
            </div>
            <FeaturedRestaurants />
          </div>
        </section>

        <section id="for-restaurants" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                É Dono de um Restaurante?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Junte-se à nossa plataforma para alcançar mais clientes, gerenciar pedidos e expandir seu negócio online.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-x-2">
               <Button size="lg" asChild>
                <Link href="/signup">
                  Cadastre seu Restaurante <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
