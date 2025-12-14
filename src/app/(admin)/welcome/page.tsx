'use client';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { doc, collection } from "firebase/firestore";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase";
import { Logo } from "@/components/logo";

const formSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  description: z.string().min(10, "A descrição deve ter pelo menos 10 caracteres."),
  address: z.string().min(5, "O endereço deve ter pelo menos 5 caracteres."),
  phone: z.string().min(10, "O telefone deve ser válido."),
  businessHours: z.string().min(5, "O horário de funcionamento deve ser informado."),
});

export default function WelcomePage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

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

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
        toast({ variant: "destructive", title: "Erro", description: "Você precisa estar logado para criar um restaurante." });
        return;
    }

    try {
        const restaurantsColRef = collection(firestore, 'restaurants');
        const newRestaurantRef = doc(restaurantsColRef); // Create a new doc with a generated ID
        
        const restaurantData = {
            ...values,
            id: newRestaurantRef.id,
            ownerId: user.uid,
        };

        await addDocumentNonBlocking(restaurantsColRef, restaurantData);
        
        toast({
            title: "Restaurante criado com sucesso!",
            description: "Você será redirecionado para o painel."
        });

        router.push('/dashboard');

    } catch (error) {
        console.error("Erro ao criar o restaurante:", error);
        toast({
            variant: "destructive",
            title: "Uh oh! Algo deu errado.",
            description: "Não foi possível criar seu restaurante. Tente novamente.",
        });
    }
  }

  return (
    <div className="w-full lg:grid lg:min-h-[600px] lg:grid-cols-2 xl:min-h-[800px]">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[400px] gap-6">
            <div className="grid gap-2 text-center">
                <h1 className="text-3xl font-bold font-headline">Bem-vindo(a) ao GourmetGo!</h1>
                <p className="text-balance text-muted-foreground">
                    Falta pouco para começar a vender. Complete o cadastro do seu restaurante.
                </p>
            </div>
             <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                        <Textarea placeholder="Descreva o seu restaurante, o tipo de comida, o ambiente..." {...field} />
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
                <div className="grid grid-cols-2 gap-4">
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
                        name="businessHours"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Horário</FormLabel>
                            <FormControl>
                            <Input placeholder="Ex: Seg-Sex 9h-22h" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>
                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Salvando...' : 'Salvar e Continuar'}
                </Button>
                </form>
            </Form>
        </div>
      </div>
       <div className="hidden bg-muted lg:flex items-center justify-center p-10">
            <Logo />
      </div>
    </div>
  );
}