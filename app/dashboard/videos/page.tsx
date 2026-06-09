import Link from "next/link";
import { CalendarDays, Clapperboard, FileJson, Send, ShieldCheck, Sparkles } from "lucide-react";

import { VideoProjectCard } from "@/components/video/video-project-card";
import { VideoRevenueCalculator } from "@/components/video/video-revenue-calculator";
import { VideoSettingsPanel } from "@/components/video/video-settings-panel";
import { VideoWorkflow } from "@/components/video/video-workflow";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  videoAddOns,
  videoDisclaimer,
  videoProjects,
  videoSalesScripts,
  videoNextBestActions
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function VideosPage() {
  return (
    <div className="grid gap-8">
      <section className="glass-card overflow-hidden rounded-lg p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Badge variant="violet">Gerador de Vídeos IA</Badge>
            <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight text-white md:text-5xl">
              Crie Reels, Shorts e vídeos curtos para negócios locais.
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">
              Gere ideias, roteiros, legendas, narração, cenas, chamadas para WhatsApp e briefs prontos para produzir vídeos com IA ou manualmente.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#workflow" className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }))}>
                <Clapperboard className="h-5 w-5" />
                Criar vídeo
              </a>
              <a href="#workflow" className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
                <Sparkles className="h-5 w-5" />
                Gerar roteiro
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Criar pacote de vídeos", "Gerar calendário de vídeos", "Exportar briefing", "Salvar no cliente", "Adicionar à proposta"].map((cta) => (
                <Badge key={cta} variant="slate">{cta}</Badge>
              ))}
            </div>
          </div>
          <Card className="p-5">
            <p className="eyebrow">Estúdio de Vídeos IA</p>
            <h2 className="mt-3 text-xl font-semibold text-white">
              Conteúdo em Vídeo para Negócios Locais
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Workflow integration-ready inspirado em automações self-hosted, como MoneyPrinterTurbo e APIs similares, sem assumir renderização Python/Docker no navegador.
            </p>
            <div className="mt-5 grid gap-3">
              {[
                ["Roteiro e cenas", FileJson],
                ["Checklist de assets", ShieldCheck],
                ["Briefing JSON exportável", FileJson],
                ["Fila de renderização opcional", Send],
                ["Calendário de vídeos", CalendarDays]
              ].map(([label, Icon]) => (
                <div key={String(label)} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] p-3">
                  <Icon className="h-4 w-4 text-primary" />
                  <span className="text-sm text-slate-200">{label as string}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <Card className="border-amber/30 bg-amber/10 p-4">
        <p className="text-sm leading-6 text-amber-100">{videoDisclaimer}</p>
      </Card>

      <section id="workflow">
        <VideoWorkflow />
      </section>

      <section className="grid gap-5">
        <div>
          <p className="eyebrow">Projetos de vídeo</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Rascunhos, renderizações e aprovações</h2>
        </div>
        {videoProjects.map((project) => (
          <VideoProjectCard key={project.id} project={project} />
        ))}
      </section>

      <VideoSettingsPanel />

      <section className="grid gap-5">
        <div>
          <p className="eyebrow">Módulo para proposta</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Vídeos IA no Offer Builder</h2>
        </div>
        <Card className="p-5">
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h3 className="text-lg font-semibold text-white">Vídeos IA</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Nesta etapa, serão criados roteiros, legendas, listas de cenas e briefs para vídeos curtos do negócio. Caso exista integração com um gerador de vídeo compatível, os briefs poderão ser enviados para renderização. Todos os vídeos devem ser revisados antes da publicação e devem usar apenas materiais próprios, licenciados ou autorizados.
              </p>
              <p className="mt-4 rounded-md border border-rose/30 bg-rose/10 p-4 text-sm leading-6 text-rose-100">
                Não está incluso o uso de materiais protegidos por direitos autorais sem autorização, promessa de viralização, garantia de alcance, garantia de vendas, imitação de pessoas reais sem consentimento ou publicação automática sem revisão.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Ideias de vídeos",
                "Roteiros de Reels",
                "Legendas",
                "Narração",
                "Textos na tela",
                "Listas de cenas",
                "Sugestões de B-roll",
                "Briefs para IA",
                "Renderização automática",
                "Calendário de publicação",
                "Revisão humana",
                "Aprovação do cliente"
              ].map((item) => (
                <label key={item} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] p-3 text-sm text-slate-200">
                  <input type="checkbox" defaultChecked={item !== "Renderização automática"} className="h-4 w-4 accent-primary" />
                  {item}
                </label>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section className="grid gap-5">
        <div>
          <p className="eyebrow">Add-ons de vídeo</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Pacotes extras para ticket médio e recorrência</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {videoAddOns.map((addOn) => (
            <Card key={addOn.name} className="p-4">
              <Badge variant="violet">Vídeos IA</Badge>
              <h3 className="mt-3 text-base font-semibold text-white">{addOn.name}</h3>
              <p className="mt-2 text-xl font-black text-whatsapp">{addOn.price}</p>
            </Card>
          ))}
        </div>
        <p className="rounded-md border border-amber/30 bg-amber/10 p-4 text-sm leading-6 text-amber-100">
          Valores são sugestões. Ajuste conforme complexidade, revisão, necessidade de edição manual, uso de ferramentas pagas e quantidade de vídeos.
        </p>
      </section>

      <VideoRevenueCalculator />

      <section className="grid gap-5">
        <div>
          <p className="eyebrow">Próxima melhor ação</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Como vender vídeos sem prometer milagre</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {videoNextBestActions.map((action) => (
            <Card key={action} className="p-4">
              <p className="text-sm leading-6 text-slate-200">{action}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-5">
        <div>
          <p className="eyebrow">Biblioteca de scripts</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Vídeos IA</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {videoSalesScripts.map((script) => (
            <Card key={script.title} className="p-5">
              <h3 className="text-base font-semibold text-white">{script.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{script.content}</p>
            </Card>
          ))}
        </div>
      </section>

      <Card className="p-5">
        <h2 className="text-lg font-semibold text-white">Atalho comercial</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Use esta página para gerar roteiro, salvar no CRM, adicionar à proposta e depois vender manutenção com vídeos IA. O conteúdo é assistido por IA, mas sempre passa por revisão humana.
        </p>
        <Link href="/precos" className={cn(buttonVariants({ variant: "secondary" }), "mt-5")}>
          Ver pacotes e preços
        </Link>
      </Card>
    </div>
  );
}
