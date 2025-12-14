'use client';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";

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
import { useUser, useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking } from "@/firebase";
import { collection, query, where, doc, updateDoc } from "firebase/firestore";
import type { Restaurant } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  description: z.string().min(10, "A descrição deve ter pelo menos 10 caracteres."),
  address: z.string().min(5, "O endereço deve ter pelo menos 5 caracteres."),
  phone: z.string().min(10, "O telefone deve ser válido."),
  businessHours: z.string().min(5, "O horário de funcionamento deve ser informado."),
});

export default function SettingsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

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
      businessHours: "",
    },
  });
  
  useEffect(() => {
    if (restaurant) {
      form.reset({
        name: restaurant.name,
        description: restaurant.description,
        address: restaurant.address,
        phone: restaurant.phone,
        businessHours: restaurant.businessHours,
      });
    }
  }, [restaurant, user, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!restaurant) {
        toast({ variant: "destructive", title: "Erro", description: "Restaurante não encontrado." });
        return;
    }
    
    const restaurantRef = doc(firestore, 'restaurants', restaurant.id);
    updateDocumentNonBlocking(restaurantRef, values);
    
    toast({
        title: "Sucesso!",
        description: "As informações do restaurante foram atualizadas."
    });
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
       // This case is handled by the layout now, but good to keep as a fallback.
       // router.push('/welcome'); 
      return (
          <div className="flex-1 space-y-4 p-8 pt-6">
            <h2 className="text-2xl font-bold">Nenhum restaurante encontrado.</h2>
            <p className="text-muted-foreground">
                Complete o cadastro do seu restaurante para acessar as configurações.
            </p>
             <Button onClick={() => router.push('/welcome')}>Cadastrar Restaurante</Button>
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
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
               </div>
                <FormField
                    control={form.control}
                    name="businessHours"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Horário de Funcionamento</FormLabel>
                         <FormControl>
                            <Input placeholder="Ex: Seg-Sex 9h-22h, Sab-Dom 11h-23h" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              <Button type="submit">Salvar Alterações</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
