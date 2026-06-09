import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CTASectionProps = {
  title?: string;
  description?: string;
};

export function CTASection({
  title = "Seu negócio parece profissional antes mesmo do primeiro atendimento.",
  description = "Escolha um pacote, envie os dados e receba uma presença digital organizada para transformar visitas em conversas no WhatsApp."
}: CTASectionProps) {
  return (
    <section className="py-16">
      <div className="section-shell">
        <div className="glass-card grid gap-6 rounded-lg p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <p className="eyebrow">Pronto para vender mais claro</p>
            <h2 className="mt-2 text-2xl font-semibold text-white md:text-3xl">
              {title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/cadastro" className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }))}>
              <MessageCircle className="h-5 w-5" />
              Quero contratar
            </Link>
            <Link href="/precos" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
              Ver pacotes
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
