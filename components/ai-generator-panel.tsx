"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { z } from "zod";

import { AIOutputCard } from "@/components/ai-output-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { GeneratedAsset } from "@/lib/types";

const generatorSchema = z.object({
  businessName: z.string().min(2, "Informe o negócio."),
  niche: z.string().min(2, "Informe o nicho."),
  city: z.string().min(2, "Informe a cidade.")
});

const toolLabels: Record<string, string> = {
  bio: "Bio profissional",
  posts: "Ideias de posts",
  caption: "Legenda",
  whatsapp: "Mensagem WhatsApp",
  offer: "Oferta local",
  growth: "Plano de 30 dias"
};

export function AIGeneratorPanel() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<GeneratedAsset | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setResult(null);
    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData);
    const parsed = generatorSchema.safeParse(values);

    if (!parsed.success) {
      setMessage(parsed.error.errors[0]?.message ?? "Revise os campos.");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    const type = String(values.type);
    const businessName = String(values.businessName);
    const niche = String(values.niche);
    const city = String(values.city);
    const offer = String(values.offer || "atendimento rápido pelo WhatsApp");

    setResult({
      id: `asset-${Date.now()}`,
      title: toolLabels[type] ?? "Conteúdo gerado",
      type,
      content: buildMockContent(type, businessName, niche, city, offer)
    });
    setLoading(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <Card className="p-5">
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="type">Tipo de geração</Label>
            <Select id="type" name="type" defaultValue="bio">
              <option value="bio">Bio profissional</option>
              <option value="posts">Ideias de posts</option>
              <option value="caption">Legenda</option>
              <option value="whatsapp">Mensagem WhatsApp</option>
              <option value="offer">Oferta local</option>
              <option value="growth">Plano de 30 dias</option>
            </Select>
          </div>
          <Field label="Negócio" name="businessName" placeholder="Ex.: Prado Pilates" />
          <Field label="Nicho" name="niche" placeholder="Ex.: pilates" />
          <Field label="Cidade" name="city" placeholder="Ex.: Brasília, DF" />
          <div className="grid gap-2">
            <Label htmlFor="offer">Oferta ou serviço principal</Label>
            <Textarea id="offer" name="offer" placeholder="Ex.: avaliação inicial para novos alunos" />
          </div>
          {message ? <p className="text-sm text-rose-200">{message}</p> : null}
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Gerar em PT-BR
          </Button>
        </form>
      </Card>
      {loading ? (
        <Card className="flex min-h-72 items-center justify-center p-8 text-center">
          <div>
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-4 text-sm text-slate-300">Gerando conteúdo comercial em PT-BR...</p>
          </div>
        </Card>
      ) : result ? (
        <AIOutputCard asset={result} />
      ) : (
        <Card className="flex min-h-72 items-center justify-center p-8 text-center">
          <div>
            <Sparkles className="mx-auto h-8 w-8 text-primary" />
            <h3 className="mt-4 text-lg font-semibold text-white">Pronto para gerar</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Escolha um formato e gere textos comerciais para Instagram, WhatsApp e crescimento local.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}

function Field({ label, name, placeholder }: { label: string; name: string; placeholder: string }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} placeholder={placeholder} />
    </div>
  );
}

function buildMockContent(type: string, business: string, niche: string, city: string, offer: string) {
  const base = {
    bio: `${business} | ${niche} em ${city}\n${offer}\nChame no WhatsApp e receba o próximo passo.`,
    posts: `1. Dúvida que impede o cliente de contratar ${business}\n2. Bastidores do atendimento\n3. Prova social de cliente local\n4. Oferta da semana com CTA\n5. Checklist rápido antes de comprar`,
    caption: `Nem sempre o cliente precisa de mais opções. Ele precisa entender o próximo passo. No ${business}, você recebe orientação clara sobre ${offer}. Chame no WhatsApp e fale com a equipe.`,
    whatsapp: `Oi! Obrigado por chamar o ${business}. Me conta o que você procura e em qual região você está? Assim já te envio a melhor orientação.`,
    offer: `${business} ajuda quem procura ${niche} em ${city} a resolver ${offer} com atendimento claro, rápido e profissional.`,
    growth: `Semana 1: organizar bio, WhatsApp e Google.\nSemana 2: publicar dúvidas frequentes e prova social.\nSemana 3: criar oferta local.\nSemana 4: acompanhar leads e ajustar mensagens.`
  };

  return base[type as keyof typeof base] ?? base.bio;
}
