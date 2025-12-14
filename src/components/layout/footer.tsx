import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-center gap-4">
            <Logo />
            <p className="text-center text-sm leading-loose text-muted-foreground">
              © {new Date().getFullYear()} GourmetGo. Todos os direitos reservados.
            </p>
        </div>
      </div>
    </footer>
  );
}
