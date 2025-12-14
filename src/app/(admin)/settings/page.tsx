'use client';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, doc, updateDoc } from "firebase/firestore";
import type { Restaurant } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  description: z.string().min(10, "A descrição deve ter pelo menos 10 caracteres."),
  address: z.string().min(5, "O endereço deve ter pelo menos 5 caracteres."),
  phone: z.string().min(10, "O telefone deve ser válido."),
  email: z.string().email("O e-mail deve ser válido."),
});

export default function SettingsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const restaurantsQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'restaurants'), where('ownerId', '==', user.uid)) : null,
    [firestore, user]
  );
  const { data: restaurants, isLoading: isLoadingRestaurants } = useCollection<Restaurant>(restaurantsQuery);
  const restaurant = restaurants?.[0];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      address: "",
      phone: "",
      email: "",
    },
  });
  
  useEffect(() => {
    if (restaurant) {
      form.reset({
        name: restaurant.name,
        description: restaurant.description,
        address: restaurant.address,
        phone: restaurant.phone,
        email: user?.email || '', 
      });
    }
  }, [restaurant, user, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!restaurant) {
        toast({ variant: "destructive", title: "Erro", description: "Restaurante não encontrado." });
        return;
    }
    try {
        const restaurantRef = doc(firestore, 'restaurants', restaurant.id);
        await updateDoc(restaurantRef, {
            name: values.name,
            description: values.description,
            address: values.address,
            phone: values.phone,
        });
        toast({
            title: "Sucesso!",
            description: "As informações do restaurante foram atualizadas."
        });
    } catch (error) {
        console.error("Erro ao atualizar o restaurante:", error);
        toast({
            variant: "destructive",
            title: "Uh oh! Algo deu errado.",
            description: "Não foi possível salvar as alterações. Tente novamente.",
        });
    }
  }

  const isLoading = isUserLoading || isLoadingRestaurants;

  if (isLoading) {
    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
             <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight font-headline">
                Configurações
                </h2>
            </div>
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-48 mb-2" />
                    <Skeleton className="h-4 w-64" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-32" />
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
          Configurações
        </h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Configurações da Loja</CardTitle>
          <CardDescription>
            Gerencie as informações do seu restaurante.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome do Restaurante</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Endereço</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Telefone</FormLabel>
                         <FormControl>
                            <Input {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>E-mail de Contato</FormLabel>
                         <FormControl>
                            <Input type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
               </div>
              <Button type="submit">Salvar Alterações</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
