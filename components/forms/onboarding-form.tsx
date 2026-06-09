"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const onboardingSchema = z.object({
  businessName: z.string().min(2, "Informe o nome do negócio."),
  niche: z.string().min(2, "Informe o nicho."),
  city: z.string().min(2, "Informe a cidade."),
  targetCustomer: z.string().min(3, "Descreva o cliente ideal."),
  whatsapp: z.string().min(8, "Informe o WhatsApp.")
});

export function OnboardingForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = onboardingSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      setMessage(result.error.errors[0]?.message ?? "Revise as informações obrigatórias.");
      return;
    }

    setMessage("Onboarding validado. Com Supabase Storage ativo, arquivos e respostas serão salvos no portal.");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nome do negócio" name="businessName" placeholder="Ex.: Studio Bela Pele" />
        <Field label="Nicho" name="niche" placeholder="Ex.: estética" />
        <Field label="Cidade" name="city" placeholder="Ex.: Curitiba, PR" />
        <Field label="Cliente ideal" name="targetCustomer" placeholder="Ex.: mulheres de 25 a 45 anos" />
        <Field label="Serviço principal" name="mainService" placeholder="Ex.: limpeza de pele" />
        <Field label="Oferta principal" name="mainOffer" placeholder="Ex.: avaliação inicial com condição especial" />
        <Field label="Instagram" name="instagramLink" placeholder="https://instagram.com/..." />
        <Field label="WhatsApp" name="whatsapp" placeholder="+55 41 99999-0000" />
        <Field label="Perfil do Google" name="googleBusinessLink" placeholder="https://maps.google.com/..." />
        <Field label="Cores da marca" name="brandColors" placeholder="Ex.: verde, branco e dourado" />
      </div>
      <Area label="Concorrentes" name="competitors" placeholder="Cole links de perfis, Google ou sites de concorrentes." />
      <Area label="Descrição do negócio" name="businessDescription" placeholder="Explique o que vocês vendem, diferenciais e região atendida." />
      <Area label="Perguntas comuns dos clientes" name="commonCustomerQuestions" placeholder="Liste dúvidas frequentes antes da compra." />
      <div className="rounded-md border border-dashed border-white/20 bg-white/[0.04] p-5">
        <Label htmlFor="files" className="flex items-center gap-2">
          <UploadCloud className="h-4 w-4 text-primary" />
          Upload de logo, fotos e arquivos
        </Label>
        <Input id="files" name="files" type="file" multiple className="mt-3" />
        <p className="mt-2 text-xs text-slate-400">
          Em mock mode o arquivo não é enviado. Ative Supabase Storage para salvar materiais.
        </p>
      </div>
      {message ? <p className="text-sm text-slate-200">{message}</p> : null}
      <Button type="submit" className="w-full md:w-fit">
        Enviar onboarding
      </Button>
    </form>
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

function Area({ label, name, placeholder }: { label: string; name: string; placeholder: string }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Textarea id={name} name={name} placeholder={placeholder} />
    </div>
  );
}
