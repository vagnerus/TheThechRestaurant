'use client';
import Image from 'next/image';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Restaurant, MenuCategory, MenuItem } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function MenuTable({ items, categoryId }: { items: MenuItem[], categoryId: string }) {
    const filteredItems = items.filter(item => item.categoryId === categoryId);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Itens do Cardápio</CardTitle>
                <CardDescription>
                    Gerencie os itens para esta categoria.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="hidden w-[100px] sm:table-cell">
                                <span className="sr-only">Imagem</span>
                            </TableHead>
                            <TableHead>Nome</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="hidden md:table-cell">Preço</TableHead>
                            <TableHead className="hidden md:table-cell">Descrição</TableHead>
                            <TableHead>
                                <span className="sr-only">Ações</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredItems.map(item => {
                            const itemImage = PlaceHolderImages.find(p => p.imageHint.includes(item.name.toLowerCase()));
                            return (
                                <TableRow key={item.id}>
                                    <TableCell className="hidden sm:table-cell">
                                        {itemImage && (
                                            <Image
                                                alt={item.name}
                                                className="aspect-square rounded-md object-cover"
                                                height="64"
                                                src={itemImage.imageUrl}
                                                width="64"
                                                data-ai-hint={itemImage.imageHint}
                                            />
                                        )}
                                    </TableCell>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">Ativo</Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell max-w-xs truncate">
                                        {item.description}
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Ações</DropdownMenuLabel>
                                                <DropdownMenuItem>Editar</DropdownMenuItem>
                                                <DropdownMenuItem>Duplicar</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">
                                                    Deletar
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </CardContent>
            <CardFooter>
                <div className="text-xs text-muted-foreground">
                    Mostrando <strong>1-{filteredItems.length}</strong> de <strong>{filteredItems.length}</strong> produtos
                </div>
            </CardFooter>
        </Card>
    );
}

export default function MenuPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const restaurantsQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'restaurants'), where('ownerId', '==', user.uid)) : null,
    [firestore, user]
  );
  const { data: restaurants, isLoading: isLoadingRestaurants } = useCollection<Restaurant>(restaurantsQuery);
  const restaurant = restaurants?.[0];

  const categoriesQuery = useMemoFirebase(
    () => restaurant ? query(collection(firestore, 'restaurants', restaurant.id, 'menuCategories')) : null,
    [firestore, restaurant]
  );
  const { data: categories, isLoading: isLoadingCategories } = useCollection<MenuCategory>(categoriesQuery);

  const allItemsQuery = useMemoFirebase(() => {
    if (!restaurant || !categories || categories.length === 0) return null;
    // A query 'in' is limited to 30 elements. If there are more categories, this will need a different approach.
    const categoryIds = categories.map(c => c.id);
    return query(collection(firestore, 'restaurants', restaurant.id, 'menuItems'), where('categoryId', 'in', categoryIds));
}, [firestore, restaurant, categories]);

  const { data: menuItems, isLoading: isLoadingItems } = useCollection<MenuItem>(allItemsQuery);

  const isLoading = isUserLoading || isLoadingRestaurants || isLoadingCategories || isLoadingItems;
  
  if (isLoading) {
    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <Skeleton className="h-8 w-64 mb-2" />
                    <Skeleton className="h-4 w-80" />
                </div>
                <Skeleton className="h-10 w-32" />
            </div>
            <Skeleton className="h-10 w-full" />
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-40 mb-2" />
                    <Skeleton className="h-4 w-60" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-40 w-full" />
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
                Cadastre seu restaurante para começar a gerenciar seu cardápio.
            </p>
          </div>
      )
  }
  
  if (!categories || categories.length === 0) {
     return (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm p-8 text-center">
            <div className="flex flex-col items-center gap-2">
                <h2 className="text-2xl font-bold">Nenhuma categoria encontrada.</h2>
                <p className="text-muted-foreground">
                    Adicione categorias ao seu cardápio para começar.
                </p>
                 <Button className="mt-4">
                    <PlusCircle className="mr-2 h-4 w-4" /> Adicionar Categoria
                </Button>
            </div>
          </div>
      )
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline">Gerenciamento de Cardápio</h2>
          <p className="text-muted-foreground">
            Gerencie as categorias e itens do seu cardápio.
          </p>
        </div>
        <div className="flex items-center space-x-2">
           <Button variant="outline">
            <PlusCircle className="mr-2 h-4 w-4" /> Adicionar Categoria
          </Button>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Adicionar Item
          </Button>
        </div>
      </div>

      <Tabs defaultValue={categories[0].id} className="space-y-4">
        <TabsList>
          {categories.map((category) => (
            <TabsTrigger key={category.id} value={category.id}>
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => (
          <TabsContent key={category.id} value={category.id}>
            {menuItems && <MenuTable items={menuItems} categoryId={category.id} />}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
