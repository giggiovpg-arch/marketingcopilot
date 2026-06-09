import { Download, RefreshCcw } from "lucide-react";

import { AIOutputCard } from "@/components/ai-output-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { generatedAssets } from "@/lib/mock-data";

export default function ClientDeliveriesPage() {
  return (
    <div className="grid gap-8">
      <div>
        <p className="eyebrow">Entregas</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
          Materiais finais para usar hoje
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">
          Copie mensagens, baixe ideias de conteúdo e peça revisão quando precisar de ajuste.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {generatedAssets.map((asset) => (
          <AIOutputCard key={asset.id} asset={asset} />
        ))}
      </div>
      <Card className="p-5">
        <h2 className="text-lg font-semibold text-white">Ações da entrega</h2>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button variant="secondary">
            <Download className="h-4 w-4" />
            Baixar ideias de conteúdo
          </Button>
          <Button variant="outline">
            <RefreshCcw className="h-4 w-4" />
            Solicitar revisão
          </Button>
        </div>
      </Card>
    </div>
  );
}
