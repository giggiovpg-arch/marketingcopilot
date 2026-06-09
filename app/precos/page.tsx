import Link from "next/link";
import { ArrowLeft, Clapperboard, CreditCard, ShieldCheck } from "lucide-react";

import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { PricingCard } from "@/components/pricing-card";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { servicePackages, videoAddOns, videoDisclaimer, videoPackageComparison } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main className="py-14">
        <div className="section-shell">
          <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "mb-6")}>
            <ArrowLeft className="h-4 w-4" />
            Voltar para a página inicial
          </Link>
          <div className="max-w-3xl">
            <Badge variant="green">Pacotes de presença digital</Badge>
            <h1 className="mt-4 text-4xl font-black leading-tight text-white md:text-5xl">
              Planos para transformar visita em conversa no WhatsApp.
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Comece com o básico em 48 horas ou evolua para CRM, IA recepcionista, campanhas e plano de crescimento.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {servicePackages.map((item) => (
              <PricingCard key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Card className="p-5">
              <CreditCard className="h-6 w-6 text-primary" />
              <h2 className="mt-4 text-lg font-semibold text-white">Pagamentos prontos para conectar</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Stripe e Mercado Pago ficam em modo placeholder quando as chaves não existem. Assim você testa a venda sem cobrança real.
              </p>
            </Card>
            <Card className="p-5">
              <ShieldCheck className="h-6 w-6 text-whatsapp" />
              <h2 className="mt-4 text-lg font-semibold text-white">Entrega com checklist</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Cada pacote gera tarefas, materiais de entrega, mensagens e status para o cliente acompanhar pelo portal.
              </p>
            </Card>
          </div>
          <section className="mt-12 grid gap-5">
            <div>
              <Badge variant="violet">Vídeos IA / Automação opcional</Badge>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                Add-ons de Reels Automáticos e vídeos curtos
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">
                Vídeo entra como add-on em pacotes mais baratos e como módulo incluído nos pacotes premium. A renderização automática depende de backend/API conectado.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {videoAddOns.map((addOn) => (
                <Card key={addOn.name} className="p-4">
                  <Clapperboard className="h-5 w-5 text-violet" />
                  <h3 className="mt-3 text-base font-semibold text-white">{addOn.name}</h3>
                  <p className="mt-2 text-xl font-black text-whatsapp">{addOn.price}</p>
                </Card>
              ))}
            </div>
            <p className="rounded-md border border-amber/30 bg-amber/10 p-4 text-sm leading-6 text-amber-100">
              Valores são sugestões. Ajuste conforme complexidade, revisão, necessidade de edição manual, uso de ferramentas pagas e quantidade de vídeos.
            </p>
          </section>
          <section className="mt-12 grid gap-5">
            <div>
              <h2 className="text-3xl font-semibold text-white">Comparativo de vídeo nos pacotes</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">
                Use este quadro para vender o módulo certo sem prometer alcance, viralização ou vendas garantidas.
              </p>
            </div>
            <div className="overflow-x-auto rounded-lg border border-white/10">
              <table className="w-full min-w-[820px] border-collapse bg-white/[0.03] text-left text-sm">
                <thead className="bg-white/[0.06] text-slate-200">
                  <tr>
                    <th className="p-3 font-semibold">Pacote</th>
                    <th className="p-3 font-semibold">Inclui vídeos IA?</th>
                    <th className="p-3 font-semibold">Quantos roteiros?</th>
                    <th className="p-3 font-semibold">Geração automática?</th>
                    <th className="p-3 font-semibold">Revisão humana?</th>
                  </tr>
                </thead>
                <tbody>
                  {videoPackageComparison.map(([name, includesVideo, scripts, automatic, review]) => (
                    <tr key={name} className="border-t border-white/10">
                      <td className="p-3 font-medium text-white">{name}</td>
                      <td className="p-3 text-slate-300">{includesVideo}</td>
                      <td className="p-3 text-slate-300">{scripts}</td>
                      <td className="p-3 text-slate-300">{automatic}</td>
                      <td className="p-3 text-slate-300">{review}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="rounded-md border border-amber/30 bg-amber/10 p-4 text-sm leading-6 text-amber-100">
              {videoDisclaimer}
            </p>
          </section>
        </div>
        <CTASection
          title="Escolha o pacote e deixe o caminho do contato claro."
          description="O cliente encontra, entende e chama. Esse é o trabalho: menos confusão, mais conversa qualificada."
        />
      </main>
      <Footer />
    </>
  );
}
