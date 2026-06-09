import { ArrowRight, CircleDollarSign, Clapperboard, MessageCircle, Plus, Sparkles } from "lucide-react";

import { LeadStatusBadge } from "@/components/lead-status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { leads } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const columns = ["Novo", "Contatado", "Reunião", "Proposta enviada", "Fechado", "Perdido"];

export default function CRMPage() {
  return (
    <div className="grid gap-8">
      <PageTitle
        eyebrow="CRM"
        title="Pipeline comercial"
        description="Veja onde cada oportunidade está e qual ação pode transformar conversa em pacote vendido."
      />
      <div className="grid gap-4 xl:grid-cols-3 2xl:grid-cols-6">
        {columns.map((column) => {
          const items = leads.filter((lead) => lead.status === column);
          return (
            <Card key={column} className="min-h-72 p-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-white">{column}</h2>
                <span className="rounded-md bg-white/10 px-2 py-1 text-xs text-slate-300">
                  {items.length}
                </span>
              </div>
              <div className="mt-4 grid gap-3">
                {items.length === 0 ? (
                  <p className="rounded-md border border-dashed border-white/10 p-4 text-sm leading-6 text-slate-400">
                    Sem leads nesta etapa.
                  </p>
                ) : (
                  items.map((lead) => (
                    <div key={lead.id} className="rounded-md border border-white/10 bg-white/[0.04] p-3">
                      <LeadStatusBadge status={lead.status} />
                      <p className="mt-3 text-sm font-semibold text-white">{lead.businessName}</p>
                      <p className="mt-1 text-xs text-slate-400">{lead.leadName}</p>
                      <p className="mt-3 flex items-center gap-2 text-sm text-emerald-100">
                        <CircleDollarSign className="h-4 w-4" />
                        {formatCurrency(lead.estimatedValue)}
                      </p>
                      <p className="mt-3 text-xs leading-5 text-slate-300">{lead.aiSuggestedNextAction}</p>
                      {lead.hasVideoOpportunity ? (
                        <div className="mt-3">
                          <Badge variant="violet">Vídeo: {lead.videoPackageSuggested}</Badge>
                        </div>
                      ) : null}
                    </div>
                  ))
                )}
              </div>
            </Card>
          );
        })}
      </div>
      <Card className="p-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
          Próximo ritual comercial
          <ArrowRight className="h-5 w-5 text-primary" />
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Abra leads em “Contatado”, envie diagnóstico curto, registre nota no CRM e marque follow-up. A IA sugerida deve acelerar a conversa, não substituir relacionamento real.
        </p>
      </Card>
      <Card className="p-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
          <Clapperboard className="h-5 w-5 text-primary" />
          Ações de vídeo no CRM
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            ["Criar projeto de vídeo", Plus],
            ["Gerar 3 ideias de Reels", Sparkles],
            ["Gerar roteiro de vídeo", Clapperboard],
            ["Adicionar vídeo à proposta", Plus],
            ["Oferecer pacote de vídeos", MessageCircle],
            ["Oferecer manutenção com vídeos", ArrowRight]
          ].map(([action, Icon]) => (
            <Button key={String(action)} variant="secondary" size="sm">
              <Icon className="h-4 w-4" />
              {action as string}
            </Button>
          ))}
        </div>
      </Card>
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
