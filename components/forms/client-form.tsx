"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const clientSchema = z.object({
  businessName: z.string().min(2, "Informe o nome do negócio."),
  niche: z.string().min(2, "Informe o nicho."),
  city: z.string().min(2, "Informe a cidade."),
  whatsapp: z.string().min(8, "Informe um WhatsApp válido.")
});

export function ClientForm() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const formData = new FormData(event.currentTarget);
    const result = clientSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      setError(result.error.errors[0]?.message ?? "Revise os campos obrigatórios.");
      return;
    }

    setSuccess("Cliente validado em mock mode. Conecte Supabase para salvar no banco.");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nome do negócio" name="businessName" placeholder="Ex.: Clínica Sorriso" />
        <Field label="Nicho" name="niche" placeholder="Ex.: odontologia" />
        <Field label="Cidade" name="city" placeholder="Ex.: São Paulo, SP" />
        <Field label="Instagram URL" name="instagramUrl" placeholder="https://instagram.com/..." />
        <Field label="WhatsApp" name="whatsapp" placeholder="+55 11 99999-0000" />
        <Field label="Google Business URL" name="googleBusinessUrl" placeholder="https://maps.google.com/..." />
        <div className="grid gap-2">
          <Label htmlFor="packagePurchased">Pacote contratado</Label>
          <Select id="packagePurchased" name="packagePurchased" defaultValue="Presença Digital Express">
            <option>Presença Digital Express</option>
            <option>Marketing Local Pro</option>
            <option>Crescimento com IA</option>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <Select id="status" name="status" defaultValue="Novo">
            <option>Novo</option>
            <option>Em andamento</option>
            <option>Revisão</option>
            <option>Entregue</option>
            <option>Cancelado</option>
          </Select>
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="notes">Notas</Label>
        <Textarea id="notes" name="notes" placeholder="Resumo do pedido, materiais e observações." />
      </div>
      {error ? <p className="text-sm text-rose-200">{error}</p> : null}
      {success ? <p className="text-sm text-emerald-200">{success}</p> : null}
      <Button type="submit" className="w-full md:w-fit">
        <Save className="h-4 w-4" />
        Salvar cliente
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
