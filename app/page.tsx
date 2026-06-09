import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CircleAlert,
  Clock,
  Goal,
  MessageCircle,
  ShieldCheck,
  Store,
  Zap
} from "lucide-react";

import { CTASection } from "@/components/cta-section";
import { FeatureCard } from "@/components/feature-card";
import { Footer } from "@/components/footer";
import { MotionSection } from "@/components/motion-section";
import { PricingCard } from "@/components/pricing-card";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { aiTools, servicePackages } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

const problems = [
  "Bio do Instagram confusa",
  "Link do WhatsApp funcionando mal",
  "Perfil do Google incompleto",
  "Destaques bagunçados",
  "Posts que não explicam a oferta",
  "Cliente sem saber como falar com o negócio"
];

const trustBadges = [
  "Entrega rápida",
  "Foco em negócios locais",
  "WhatsApp otimizado",
  "Presença digital profissional"
];

export default function HomePage() {
  const express = servicePackages[0];

  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative min-h-[92svh] overflow-hidden border-b border-white/10">
          <Image
            src="/images/marketingcopilot-hero.png"
            alt="Dashboard premium do MarketingCopilot para negócios locais"
            fill
            priority
            className="object-cover object-center opacity-58"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,17,0.97)_0%,rgba(5,7,17,0.82)_42%,rgba(5,7,17,0.22)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,17,0.22)_0%,rgba(5,7,17,0.44)_72%,rgba(5,7,17,1)_100%)]" />
          <div className="section-shell relative flex min-h-[calc(92svh-4rem)] items-center py-16">
            <div className="max-w-3xl">
              <Badge variant="green">Pacote rápido para negócios locais</Badge>
              <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                Eu organizo seu Instagram, WhatsApp e Google para você receber mais contatos.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
                Pacote rápido para negócios locais que precisam parecer mais profissionais online e facilitar o contato de novos clientes.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/cadastro" className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }))}>
                  <MessageCircle className="h-5 w-5" />
                  Quero mais contatos
                </Link>
                <Link href="/precos" className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
                  Ver pacotes
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {trustBadges.map((badge) => (
                  <div key={badge} className="glass-panel rounded-md px-3 py-2 text-sm text-slate-100">
                    <Check className="mr-2 inline h-4 w-4 text-whatsapp" />
                    {badge}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <MotionSection className="py-16">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow">Onde o dinheiro escapa</p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                Seu cliente quer comprar, mas sua presença digital atrapalha a conversa.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Muitos negócios locais perdem contatos todos os dias porque o caminho entre Instagram, WhatsApp e Google não está claro.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {problems.map((problem) => (
                <Card key={problem} className="flex items-center gap-3 p-4">
                  <CircleAlert className="h-5 w-5 shrink-0 text-amber" />
                  <span className="text-sm text-slate-200">{problem}</span>
                </Card>
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection id="oferta" className="py-16">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow">Oferta pronta para vender</p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                Presença Digital Express
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Um pacote direto ao ponto para deixar o negócio com imagem mais profissional, contato mais fácil e próximos passos claros para quem já está procurando.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Badge variant="green">Até 48 horas</Badge>
                <Badge variant="default">{formatCurrency(express.price)}</Badge>
                <Badge variant="violet">Mini análise local</Badge>
              </div>
            </div>
            <Card className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-400">Pacote</p>
                  <h3 className="mt-1 text-2xl font-bold text-white">{express.name}</h3>
                </div>
                <div className="rounded-md bg-whatsapp/15 p-3 text-whatsapp">
                  <Zap className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-6 text-4xl font-black text-white">{formatCurrency(express.price)}</div>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                <Clock className="h-4 w-4 text-whatsapp" />
                Entrega até 48 horas
              </p>
              <ul className="mt-6 grid gap-3 text-sm text-slate-200">
                {[
                  "Bio do Instagram otimizada",
                  "Botão/link direto para WhatsApp",
                  "Destaques organizados",
                  "5 ideias de posts ou Reels",
                  "WhatsApp Business com mensagem inicial profissional",
                  "Ajustes básicos no Perfil da Empresa no Google",
                  "Mini análise dos concorrentes locais",
                  "Recomendações práticas para gerar mais contatos"
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/cadastro?pacote=express" className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }), "mt-7 w-full")}>
                Contratar pacote
              </Link>
            </Card>
          </div>
        </MotionSection>

        <MotionSection className="py-16">
          <div className="section-shell">
            <div className="mb-8 max-w-2xl">
              <p className="eyebrow">Pacotes simples</p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                Escolha o nível de presença digital que seu negócio precisa agora.
              </h2>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {servicePackages.map((item) => (
                <PricingCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection id="ferramentas" className="py-16">
          <div className="section-shell">
            <div className="mb-8 grid gap-4 md:grid-cols-[0.8fr_1.2fr] md:items-end">
              <div>
                <p className="eyebrow">Ferramentas com IA</p>
                <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                  Conteúdo, atendimento e diagnóstico sem começar do zero.
                </h2>
              </div>
              <p className="text-sm leading-6 text-slate-300 md:text-base">
                A estrutura foi criada para operar em mock mode durante o desenvolvimento e ligar OpenAI, Gemini ou DeepSeek quando as chaves estiverem configuradas.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {aiTools.map((tool) => (
                <FeatureCard key={tool.title} tool={tool} />
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection className="py-16">
          <div className="section-shell grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Store,
                title: "Admin completo",
                text: "Clientes, CRM, tarefas, concorrentes, finder e recepcionista em um fluxo único."
              },
              {
                icon: ShieldCheck,
                title: "Portal do cliente",
                text: "Onboarding, uploads, checklist, entregas e revisão sem conversa perdida."
              },
              {
                icon: Goal,
                title: "Foco em contato",
                text: "Cada tela foi escrita para vender mais clareza, WhatsApp e crescimento local."
              }
            ].map((item) => (
              <Card key={item.title} className="p-5">
                <item.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
              </Card>
            ))}
          </div>
        </MotionSection>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
