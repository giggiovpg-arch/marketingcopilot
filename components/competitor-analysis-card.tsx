import { CheckCircle2, Clapperboard, Link2, TrendingUp, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CompetitorAnalysis } from "@/lib/types";

export function CompetitorAnalysisCard({ analysis }: { analysis: CompetitorAnalysis }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Badge variant="violet">Análise manual/API-ready</Badge>
            <CardTitle className="mt-3">{analysis.businessName}</CardTitle>
            <a
              href={analysis.competitorUrl}
              className="mt-2 inline-flex items-center gap-2 text-sm text-primary"
              target="_blank"
              rel="noreferrer"
            >
              <Link2 className="h-4 w-4" />
              URL do concorrente
            </a>
          </div>
          <Badge variant="slate">{analysis.reviewCountPlaceholder}</Badge>
        </div>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid gap-3 md:grid-cols-2">
          {[
            ["Bio do Instagram", analysis.instagramBioQuality],
            ["Clareza da oferta", analysis.offerClarity],
            ["CTA para WhatsApp", analysis.whatsappCta],
            ["Presença no Google", analysis.googlePresence],
            ["Consistência de conteúdo", analysis.contentConsistency]
          ].map(([title, value]) => (
            <div key={title} className="rounded-md border border-white/10 bg-white/[0.04] p-4">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{value}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <ListBlock icon={XCircle} title="Fraquezas" items={analysis.weaknesses} tone="text-rose" />
          <ListBlock icon={CheckCircle2} title="Oportunidades" items={analysis.opportunities} tone="text-whatsapp" />
          <ListBlock icon={TrendingUp} title="Ideias de posts" items={analysis.postingIdeas} tone="text-primary" />
        </div>
        <div className="rounded-md border border-whatsapp/20 bg-whatsapp/10 p-4">
          <p className="text-sm font-semibold text-emerald-100">Posicionamento sugerido</p>
          <p className="mt-2 text-sm leading-6 text-slate-200">{analysis.suggestedPositioning}</p>
        </div>
        {analysis.videoAnalysis ? (
          <div className="grid gap-5 rounded-md border border-violet/30 bg-violet/10 p-5">
            <div>
              <p className="flex items-center gap-2 text-lg font-semibold text-white">
                <Clapperboard className="h-5 w-5 text-violet" />
                Análise de Vídeos dos Concorrentes
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Com base na análise pública dos concorrentes, foram identificadas oportunidades para criar vídeos curtos que expliquem serviços, respondam dúvidas comuns, mostrem bastidores, gerem confiança e facilitem o contato pelo WhatsApp.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {[
                ["Concorrente usa Reels?", analysis.videoAnalysis.usesReels ? "Sim" : "Não"],
                ["Frequência de vídeos", analysis.videoAnalysis.videoFrequency],
                ["Tipos de vídeos usados", analysis.videoAnalysis.videoTypes.join(", ")],
                ["Qualidade dos hooks", analysis.videoAnalysis.hookQuality],
                ["Clareza das legendas", analysis.videoAnalysis.captionClarity],
                ["Chamadas para WhatsApp", analysis.videoAnalysis.whatsAppCalls],
                ["Uso de prova social", analysis.videoAnalysis.socialProofUse],
                ["Uso de bastidores", analysis.videoAnalysis.behindTheScenesUse],
                ["Uso de vídeos educativos", analysis.videoAnalysis.educationalVideoUse]
              ].map(([title, value]) => (
                <div key={title} className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{value}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
              {[
                ["Frequência", analysis.videoAnalysis.scores.frequency],
                ["Clareza", analysis.videoAnalysis.scores.clarity],
                ["Hooks", analysis.videoAnalysis.scores.hooks],
                ["CTA", analysis.videoAnalysis.scores.cta],
                ["Prova social", analysis.videoAnalysis.scores.socialProof],
                ["Diferenciação", analysis.videoAnalysis.scores.differentiation]
              ].map(([label, score]) => (
                <div key={label} className="rounded-md border border-white/10 bg-slate-950/40 p-3">
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="mt-1 text-2xl font-black text-white">{score}/5</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <ListBlock icon={TrendingUp} title="5 oportunidades de vídeo" items={analysis.videoAnalysis.videoOpportunities} tone="text-primary" />
              <ListBlock icon={Clapperboard} title="3 roteiros baseados em gaps" items={analysis.videoAnalysis.gapBasedScripts} tone="text-violet" />
              <ListBlock icon={CheckCircle2} title="Plano de vídeos de 7 dias" items={analysis.videoAnalysis.sevenDayPlan} tone="text-whatsapp" />
              <div className="rounded-md border border-whatsapp/20 bg-whatsapp/10 p-4">
                <p className="text-sm font-semibold text-emerald-100">Sugestão de pacote de vídeo</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">{analysis.videoAnalysis.suggestedVideoPackage}</p>
              </div>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

type ListBlockProps = {
  icon: typeof XCircle;
  title: string;
  items: string[];
  tone: string;
};

function ListBlock({ icon: Icon, title, items, tone }: ListBlockProps) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-white">
        <Icon className={`h-4 w-4 ${tone}`} />
        {title}
      </p>
      <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-300">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
