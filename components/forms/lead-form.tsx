"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const leadSchema = z.object({
  leadName: z.string().min(2, "Informe o nome do lead."),
  businessName: z.string().min(2, "Informe o negócio."),
  phone: z.string().min(8, "Informe telefone ou WhatsApp."),
  estimatedValue: z.coerce.number().min(1, "Informe valor estimado.")
});

export function LeadForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = leadSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      setMessage(result.error.errors[0]?.message ?? "Revise os campos do lead.");
      return;
    }

    setMessage("Lead validado em mock mode. Conecte Supabase para persistir no CRM.");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nome do lead" name="leadName" placeholder="Ex.: Mariana Alves" />
        <Field label="Nome do negócio" name="businessName" placeholder="Ex.: Flor de Sal Restaurante" />
        <Field label="Telefone/WhatsApp" name="phone" placeholder="+55 85 99999-0000" />
        <Field label="E-mail" name="email" placeholder="contato@negocio.com.br" />
        <div className="grid gap-2">
          <Label htmlFor="source">Origem</Label>
          <Select id="source" name="source" defaultValue="Instagram">
            <option>Instagram</option>
            <option>Google</option>
            <option>Indicação</option>
            <option>Anúncio</option>
            <option>Manual</option>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <Select id="status" name="status" defaultValue="Novo">
            <option>Novo</option>
            <option>Contatado</option>
            <option>Reunião</option>
            <option>Proposta enviada</option>
            <option>Fechado</option>
            <option>Perdido</option>
          </Select>
        </div>
        <Field label="Valor estimado" name="estimatedValue" placeholder="997" />
        <Field label="Data de follow-up" name="followUpDate" placeholder="2026-06-12" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="notes">Notas</Label>
        <Textarea id="notes" name="notes" placeholder="O que foi observado e qual o próximo passo?" />
      </div>
      {message ? <p className="text-sm text-slate-200">{message}</p> : null}
      <Button type="submit" className="w-full md:w-fit">
        <Plus className="h-4 w-4" />
        Adicionar lead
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
