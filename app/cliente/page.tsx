import Link from "next/link";
import { CheckCircle2, Download, MessageCircle, UploadCloud } from "lucide-react";

import { AIOutputCard } from "@/components/ai-output-card";
import { ClientStatusBadge } from "@/components/client-status-badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { clients, generatedAssets, onboardingChecklist } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function ClientPortalPage() {
  const client = clients[1];

  return (
    <div className="grid gap-8">
      <div>
        <p className="eyebrow">Portal do cliente</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
          {client.businessName}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">
          Acompanhe status do pacote, envie materiais, veja checklist, copie mensagens e solicite revisão.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="p-5">
          <ClientStatusBadge status={client.status} />
          <h2 className="mt-4 text-xl font-semibold text-white">{client.packagePurchased}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">{client.notes}</p>
          <div className="mt-5 grid gap-3">
            <Link href="/cliente/onboarding" className={cn(buttonVariants({ variant: "whatsapp" }))}>
              <UploadCloud className="h-4 w-4" />
              Enviar materiais
            </Link>
            <Link href="/cliente/entregas" className={cn(buttonVariants({ variant: "secondary" }))}>
              <Download className="h-4 w-4" />
              Ver entregas
            </Link>
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="text-lg font-semibold text-white">Checklist da entrega</h2>
          <div className="mt-4 grid gap-3">
            {onboardingChecklist.map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] p-3">
                <CheckCircle2 className={cn("h-5 w-5", index < 3 ? "text-whatsapp" : "text-slate-500")} />
                <span className="text-sm text-slate-200">{item}</span>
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
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
          <MessageCircle className="h-5 w-5 text-whatsapp" />
          Solicitar revisão
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Use este espaço para pedir ajuste na bio, mensagens, calendário ou entrega final. Em produção, a solicitação vira tarefa no admin.
        </p>
      </Card>
    </div>
  );
}
