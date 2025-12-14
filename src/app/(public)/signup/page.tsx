import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Logo } from "@/components/logo"

export default function SignupPage() {
  return (
     <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] py-12">
        <Card className="mx-auto max-w-sm">
         <CardHeader className="items-center">
            <Logo />
            <CardTitle className="text-2xl font-headline">Cadastro</CardTitle>
            <CardDescription>
              Crie sua conta para começar a pedir ou vender
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
                <RadioGroup defaultValue="customer" className="grid grid-cols-2 gap-4">
                    <div>
                        <RadioGroupItem value="customer" id="customer" className="peer sr-only" />
                        <Label
                        htmlFor="customer"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                        >
                        Sou Cliente
                        </Label>
                    </div>
                    <div>
                        <RadioGroupItem
                        value="owner"
                        id="owner"
                        className="peer sr-only"
                        />
                        <Label
                        htmlFor="owner"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                        >
                        Sou Restaurante
                        </Label>
                    </div>
                </RadioGroup>

              <div className="grid gap-2">
                <Label htmlFor="full-name">Nome Completo</Label>
                <Input id="full-name" placeholder="Seu Nome" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@exemplo.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Senha</Label>
                <Input id="password" type="password" />
              </div>
              <Button type="submit" className="w-full">
                Criar Conta
              </Button>
              <Button variant="outline" className="w-full">
                Cadastrar com Google
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              Já tem uma conta?{" "}
              <Link href="/login" className="underline">
                Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
  )
}
