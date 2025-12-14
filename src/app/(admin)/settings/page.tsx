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

export default function SettingsPage() {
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
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="restaurant-name">Nome do Restaurante</Label>
            <Input id="restaurant-name" defaultValue="GourmetGo" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="restaurant-description">Descrição</Label>
            <Textarea
              id="restaurant-description"
              defaultValue="O melhor da comida contemporânea, entregue na sua casa."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="restaurant-address">Endereço</Label>
            <Input id="restaurant-address" defaultValue="Rua Exemplo, 123, Cidade, Estado" />
          </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="space-y-2">
                <Label htmlFor="restaurant-phone">Telefone</Label>
                <Input id="restaurant-phone" defaultValue="(11) 98765-4321" />
            </div>
             <div className="space-y-2">
                <Label htmlFor="restaurant-email">E-mail de Contato</Label>
                <Input id="restaurant-email" type="email" defaultValue="contato@gourmetgo.com" />
            </div>
           </div>
          <Button>Salvar Alterações</Button>
        </CardContent>
      </Card>
    </div>
  );
}