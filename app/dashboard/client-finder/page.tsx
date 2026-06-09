import { Clapperboard, DatabaseZap, Plus, Search } from "lucide-react";

import { EmptyState } from "@/components/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { clientFinderAdapters } from "@/lib/integrations/client-finder-adapters";
import { finderLeads, videoSearchPrompts } from "@/lib/mock-data";

export default function ClientFinderPage() {
  return (
    <div className="grid gap-8">
      <PageTitle
        eyebrow="Client Finder"
        title="Encontre e salve potenciais clientes locais"
        description="Cadastre oportunidades manualmente e mantenha adapters preparados para APIs oficiais. Nada de scraping proibido ou automação que burla termos."
      />
      <Card className="p-5">
        <h2 className="text-lg font-semibold text-white">Busca manual/API-ready</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <div className="grid gap-2">
            <Label htmlFor="niche">Nicho</Label>
            <Input id="niche" placeholder="Ex.: clínica estética" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="city">Cidade</Label>
            <Input id="city" placeholder="Ex.: Campinas, SP" />
          </div>
          <Button>
            <Search className="h-4 w-4" />
            Buscar
          </Button>
        </div>
        <div className="mt-5 rounded-md border border-violet/20 bg-violet/10 p-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-violet-100">
            <Clapperboard className="h-4 w-4" />
            Busca por Vídeos IA
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "Instagram sem Reels recentes",
              "Muitos posts estáticos",
              "Comentários com dúvidas repetidas",
              "Negócio visual",
              "Concorrentes usam vídeos melhor",
              "Cliente precisa explicar serviços",
              "Antes/depois permitido",
              "Precisa de prova social"
            ].map((signal) => (
              <Badge key={signal} variant="violet">{signal}</Badge>
            ))}
          </div>
          <div className="mt-4 grid gap-2 md:grid-cols-2 lg:grid-cols-5">
            {videoSearchPrompts.map((prompt) => (
              <code key={prompt} className="rounded-md border border-white/10 bg-slate-950/70 p-3 text-xs text-slate-300">
                {prompt}
              </code>
            ))}
          </div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {clientFinderAdapters.map((adapter) => (
            <div key={adapter.name} className="rounded-md border border-white/10 bg-white/[0.04] p-3">
              <DatabaseZap className="h-4 w-4 text-primary" />
              <p className="mt-2 text-sm font-semibold text-white">{adapter.name}</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Estrutura pronta para integração oficial.
              </p>
            </div>
          ))}
        </div>
      </Card>
      {finderLeads.length === 0 ? (
        <EmptyState
          icon={Search}
          title="Nenhum potencial cliente salvo"
          description="Use entrada manual ou conecte APIs oficiais para salvar empresas com pontuação e pitch sugerido."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {finderLeads.map((lead) => (
            <Card key={lead.id} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">{lead.businessName}</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    {lead.niche} · {lead.city}
                  </p>
                </div>
                <div className="rounded-md border border-whatsapp/20 bg-whatsapp/10 px-3 py-2 text-sm font-semibold text-emerald-100">
                  Score {lead.leadScore}
                </div>
              </div>
              <div className="mt-5 grid gap-3 text-sm text-slate-300">
                <p><strong className="text-white">Fraqueza:</strong> {lead.weaknessDetected}</p>
                <p><strong className="text-white">Pitch:</strong> {lead.suggestedPitch}</p>
                <p className="break-words">{lead.instagramUrl}</p>
                <p className="break-words">{lead.googleProfileUrl}</p>
                <p>{lead.whatsapp}</p>
                <p className="break-words">{lead.website}</p>
              </div>
              {lead.videoSignals ? (
                <div className="mt-5 rounded-md border border-violet/20 bg-violet/10 p-4">
                  <p className="text-sm font-semibold text-violet-100">Oportunidade de Vídeos IA</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{lead.videoOpportunityExplanation}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {lead.videoSignals.map((signal) => (
                      <Badge key={signal} variant="slate">{signal}</Badge>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {lead.suggestedVideoPackages?.map((pack) => (
                      <Badge key={pack} variant="green">{pack}</Badge>
                    ))}
                  </div>
                </div>
              ) : null}
              <Button className="mt-5" variant="secondary">
                <Plus className="h-4 w-4" />
                Salvar no CRM
              </Button>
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
