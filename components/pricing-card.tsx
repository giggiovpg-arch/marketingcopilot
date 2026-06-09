import Link from "next/link";
import { Check, Clock, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ServicePackage } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

type PricingCardProps = {
  item: ServicePackage;
};

export function PricingCard({ item }: PricingCardProps) {
  return (
    <Card
      className={cn(
        "relative flex h-full flex-col overflow-hidden",
        item.featured && "border-primary/60 bg-primary/10 shadow-glow"
      )}
    >
      {item.badge ? (
        <div className="absolute right-4 top-4">
          <Badge variant="green">{item.badge}</Badge>
        </div>
      ) : null}
      <CardHeader className="pr-28">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-primary">
          <Sparkles className="h-5 w-5" />
        </div>
        <CardTitle>{item.name}</CardTitle>
        <p className="text-sm leading-6 text-slate-300">{item.bestFor}</p>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5">
        <div>
          <div className="text-3xl font-black text-white">{formatCurrency(item.price)}</div>
          <div className="mt-2 flex items-center gap-2 text-sm text-slate-300">
            <Clock className="h-4 w-4 text-whatsapp" />
            Entrega {item.delivery}
          </div>
        </div>
        <ul className="grid gap-3 text-sm text-slate-200">
          {item.included.map((included) => (
            <li key={included} className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" />
              <span>{included}</span>
            </li>
          ))}
        </ul>
        {item.video ? (
          <div className="rounded-md border border-violet/25 bg-violet/10 p-4">
            <p className="text-sm font-semibold text-violet-100">Vídeos IA</p>
            <div className="mt-3 grid gap-2 text-xs leading-5 text-slate-300">
              <span>Inclui: {item.video.includesAI}</span>
              <span>Roteiros: {item.video.scripts}</span>
              <span>Geração automática: {item.video.automaticGeneration}</span>
              <span>Revisão humana: {item.video.humanReview}</span>
            </div>
          </div>
        ) : null}
        <Link
          href={`/cadastro?pacote=${item.id}`}
          className={cn(
            buttonVariants({
              variant: item.featured ? "whatsapp" : "secondary",
              size: "lg"
            }),
            "mt-auto w-full"
          )}
        >
          Contratar pacote
        </Link>
      </CardContent>
    </Card>
  );
}
