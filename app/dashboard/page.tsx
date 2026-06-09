import {
  BarChart3,
  ClipboardCheck,
  Clapperboard,
  DollarSign,
  Film,
  ListTodo,
  PackageCheck,
  Users,
  Video
} from "lucide-react";

import { AIOutputCard } from "@/components/ai-output-card";
import { ClientStatusBadge } from "@/components/client-status-badge";
import { DashboardMetricCard } from "@/components/dashboard-metric-card";
import { LeadStatusBadge } from "@/components/lead-status-badge";
import { Card } from "@/components/ui/card";
import {
  clients,
  dashboardMetrics,
  generatedAssets,
  leads,
  videoDashboardMetrics,
  videoNextBestActions
} from "@/lib/mock-data";

const metricIcons = [Users, BarChart3, PackageCheck, DollarSign, ListTodo, ClipboardCheck];
const videoMetricIcons = [Clapperboard, Film, Video, ListTodo, ClipboardCheck, PackageCheck, DollarSign, Users, BarChart3];

export default function DashboardPage() {
  return (
    <div className="grid gap-8">
      <PageTitle
        eyebrow="Painel admin"
        title="Visão geral da operação"
        description="Acompanhe clientes, leads, pacotes vendidos, receita estimada e tarefas pendentes em um só lugar."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dashboardMetrics.map((metric, index) => (
          <DashboardMetricCard
            key={metric.title}
            {...metric}
            icon={metricIcons[index] ?? BarChart3}
          />
        ))}
      </div>
      <div>
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-white">Métricas de Vídeos IA</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Acompanhe Reels Automáticos, roteiros, projetos ativos, renderização e receita com conteúdo em vídeo.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {videoDashboardMetrics.map((metric, index) => (
            <DashboardMetricCard
              key={metric.title}
              {...metric}
              icon={videoMetricIcons[index] ?? Clapperboard}
            />
          ))}
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="p-5">
          <h2 className="text-lg font-semibold text-white">Clientes em andamento</h2>
          <div className="mt-4 grid gap-3">
            {clients.map((client) => (
              <div key={client.id} className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-white">{client.businessName}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {client.niche} · {client.city} · {client.packagePurchased}
                    </p>
                  </div>
                  <ClientStatusBadge status={client.status} />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="text-lg font-semibold text-white">Próximos follow-ups</h2>
          <div className="mt-4 grid gap-3">
            {leads.map((lead) => (
              <div key={lead.id} className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">{lead.businessName}</p>
                    <p className="mt-1 text-sm text-slate-400">{lead.followUpDate}</p>
                  </div>
                  <LeadStatusBadge status={lead.status} />
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{lead.aiSuggestedNextAction}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {generatedAssets.map((asset) => (
          <AIOutputCard key={asset.id} asset={asset} />
        ))}
      </div>
      <Card className="p-5">
        <h2 className="text-lg font-semibold text-white">Próxima melhor ação com vídeos</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {videoNextBestActions.map((action) => (
            <div key={action} className="rounded-md border border-white/10 bg-white/[0.04] p-3 text-sm leading-6 text-slate-300">
              {action}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function PageTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">
        {description}
      </p>
    </div>
  );
}
