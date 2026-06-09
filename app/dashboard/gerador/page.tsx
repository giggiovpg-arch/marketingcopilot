import { AIGeneratorPanel } from "@/components/ai-generator-panel";
import { AIOutputCard } from "@/components/ai-output-card";
import { Card } from "@/components/ui/card";
import { generatedAssets } from "@/lib/mock-data";

export default function GeneratorPage() {
  return (
    <div className="grid gap-8">
      <PageTitle
        eyebrow="Gerador IA"
        title="Crie textos comerciais em PT-BR"
        description="Gere bio, posts, legenda, saudação WhatsApp, oferta local e plano de crescimento. Sem chave de IA, o app usa mock mode."
      />
      <AIGeneratorPanel />
      <Card className="p-5">
        <h2 className="text-lg font-semibold text-white">Últimos ativos gerados</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {generatedAssets.map((asset) => (
            <AIOutputCard key={asset.id} asset={asset} />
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
