import { Link2, Plus } from "lucide-react";

import { CompetitorAnalysisCard } from "@/components/competitor-analysis-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { competitorAnalyses } from "@/lib/mock-data";

export default function CompetitorsPage() {
  return (
    <div className="grid gap-8">
      <PageTitle
        eyebrow="Concorrentes"
        title="Análise de posicionamento local"
        description="Adicione URLs manualmente para avaliar bio, oferta, CTA, Google, consistência, fraquezas e oportunidades."
      />
      <Card className="p-5">
        <h2 className="text-lg font-semibold text-white">Adicionar concorrente</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1fr]">
          <div className="grid gap-2">
            <Label htmlFor="competitorUrl">URL do Instagram, Google ou site</Label>
            <Input id="competitorUrl" placeholder="https://..." />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="businessName">Nome do concorrente</Label>
            <Input id="businessName" placeholder="Ex.: Estética Premium" />
          </div>
          <div className="grid gap-2 md:col-span-2">
            <Label htmlFor="notes">Observações manuais</Label>
            <Textarea id="notes" placeholder="O que aparece na bio, oferta, Google e conteúdo?" />
          </div>
        </div>
        <Button className="mt-5">
          <Plus className="h-4 w-4" />
          Gerar análise
        </Button>
        <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
          <Link2 className="h-3.5 w-3.5" />
          Integrações futuras devem usar APIs oficiais e permissões adequadas.
        </p>
      </Card>
      <div className="grid gap-5">
        {competitorAnalyses.map((analysis) => (
          <CompetitorAnalysisCard key={analysis.id} analysis={analysis} />
        ))}
      </div>
    </div>
  );
}

function PageTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">{description}</p>
    </div>
  );
}
