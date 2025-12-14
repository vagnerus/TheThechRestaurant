import Image from "next/image";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { menuCategories, menuItems } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export default function MenuPage() {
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
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Adicionar Item
          </Button>
        </div>
      </div>

      <Tabs defaultValue={menuCategories[0].id} className="space-y-4">
        <TabsList>
            {menuCategories.map(category => (
                <TabsTrigger key={category.id} value={category.id}>{category.name}</TabsTrigger>
            ))}
        </TabsList>

        {menuCategories.map(category => (
            <TabsContent key={category.id} value={category.id}>
                <Card>
                <CardHeader>
                    <CardTitle>{category.name}</CardTitle>
                    <CardDescription>
                        Gerencie os itens da categoria {category.name.toLowerCase()}.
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
                        {menuItems.filter(item => item.category === category.id).map(item => (
                            <TableRow key={item.id}>
                                <TableCell className="hidden sm:table-cell">
                                    {item.image && (
                                        <Image
                                            alt={item.name}
                                            className="aspect-square rounded-md object-cover"
                                            height="64"
                                            src={item.image.imageUrl}
                                            width="64"
                                            data-ai-hint={item.image.imageHint}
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
                        ))}
                    </TableBody>
                    </Table>
                </CardContent>
                <CardFooter>
                    <div className="text-xs text-muted-foreground">
                        Mostrando <strong>1-{menuItems.filter(item => item.category === category.id).length}</strong> de <strong>{menuItems.filter(item => item.category === category.id).length}</strong> produtos
                    </div>
                </CardFooter>
                </Card>
            </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
