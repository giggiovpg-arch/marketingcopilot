import { CalendarClock, Clapperboard, MessageCircle, Plus, Sparkles } from "lucide-react";

import { EmptyState } from "@/components/empty-state";
import { LeadForm } from "@/components/forms/lead-form";
import { LeadStatusBadge } from "@/components/lead-status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { leads } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function LeadsPage() {
  return (
    <div className="grid gap-8">
      <PageTitle
        eyebrow="Leads"
        title="Organize oportunidades de venda"
        description="Registre origem, status, valor estimado, follow-up e próxima ação sugerida pela IA."
      />
      <Card className="p-5">
        <h2 className="text-lg font-semibold text-white">Adicionar lead</h2>
        <div className="mt-5">
          <LeadForm />
        </div>
      </Card>
      <Card className="p-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
          <Clapperboard className="h-5 w-5 text-primary" />
          Filtros de oportunidade de vídeo
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "Leads com oportunidade de vídeo",
            "Clientes que precisam de Reels",
            "Clientes com dúvidas frequentes que viram vídeo",
            "Clientes com manutenção de vídeo",
            "Clientes com integração de vídeo ativa"
          ].map((filter) => (
            <Badge key={filter} variant="slate">{filter}</Badge>
          ))}
        </div>
      </Card>
      {leads.length === 0 ? (
        <EmptyState
          icon={MessageCircle}
          title="Nenhum lead novo"
          description="Quando um contato chegar do Instagram, Google, anúncio ou indicação, ele aparece aqui."
        />
      ) : (
        <div className="grid gap-4">
          {leads.map((lead) => (
            <Card key={lead.id} className="p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <LeadStatusBadge status={lead.status} />
                  <h2 className="mt-3 text-xl font-semibold text-white">{lead.businessName}</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    {lead.leadName} · {lead.source} · {lead.phone}
                  </p>
                  {lead.hasVideoOpportunity ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="violet">Oportunidade de vídeo</Badge>
                      <Badge variant="green">{lead.videoPackageSuggested}</Badge>
                    </div>
                  ) : null}
                </div>
                <div className="rounded-md border border-whatsapp/20 bg-whatsapp/10 px-4 py-3 text-sm text-emerald-100">
                  {formatCurrency(lead.estimatedValue)}
                </div>
              </div>
              <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
                <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold text-white">
                    <CalendarClock className="h-4 w-4 text-primary" />
                    Follow-up
                  </p>
                  <p className="mt-2 text-sm text-slate-300">{lead.followUpDate}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{lead.notes}</p>
                </div>
                <div className="rounded-md border border-primary/20 bg-primary/10 p-4">
                  <p className="text-sm font-semibold text-blue-100">Próxima ação sugerida</p>
                  <p className="mt-2 text-sm leading-6 text-slate-200">{lead.aiSuggestedNextAction}</p>
                </div>
              </div>
              <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
                <div className="rounded-md border border-violet/20 bg-violet/10 p-4">
                  <p className="text-sm font-semibold text-violet-100">Dados de vídeo</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Ideias geradas: {lead.videoIdeasGenerated ?? 0} · Projetos: {lead.videoProjectsCount ?? 0} · Último projeto: {lead.lastVideoProjectDate || "nenhum"}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Manutenção com vídeo: {lead.videoMaintenanceOpportunity ? "boa oportunidade" : "avaliar depois"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 rounded-md border border-white/10 bg-white/[0.04] p-4">
                  {[
                    ["Criar projeto de vídeo", Plus],
                    ["Gerar 3 ideias de Reels", Sparkles],
                    ["Gerar roteiro de vídeo", Clapperboard],
                    ["Adicionar vídeo à proposta", Plus],
                    ["Oferecer pacote de vídeos", MessageCircle],
                    ["Oferecer manutenção com vídeos", CalendarClock]
                  ].map(([action, Icon]) => (
                    <Button key={String(action)} variant="secondary" size="sm">
                      <Icon className="h-4 w-4" />
                      {action as string}
                    </Button>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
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
