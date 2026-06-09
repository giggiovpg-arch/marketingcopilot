import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/#oferta", label: "Oferta" },
  { href: "/precos", label: "Pacotes" },
  { href: "/#ferramentas", label: "Ferramentas" },
  { href: "/login", label: "Entrar" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-black text-white shadow-glow">
            MC
          </span>
          <span className="text-sm font-semibold text-white sm:text-base">
            MarketingCopilot
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/cadastro" className={cn(buttonVariants({ variant: "whatsapp" }))}>
            Quero mais contatos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Link
          href="/precos"
          aria-label="Abrir pacotes"
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
        >
          <Menu className="h-5 w-5" />
        </Link>
      </div>
    </header>
  );
}
