import { Bot, Save } from "lucide-react";

import { ReceptionistFlowCard } from "@/components/receptionist-flow-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { receptionistConfigs } from "@/lib/mock-data";

export default function ReceptionistPage() {
  return (
    <div className="grid gap-8">
      <PageTitle
        eyebrow="IA recepcionista"
        title="Configure atendimento, FAQ e qualificação"
        description="Defina serviços, horários, localização, preços, tom de voz e mensagens de passagem para humano."
      />
      <Card className="p-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
          <Bot className="h-5 w-5 text-whatsapp" />
          Configuração do cliente
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label="Nome do negócio" name="businessName" placeholder="Studio Bela Pele" />
          <Field label="Serviços" name="services" placeholder="Limpeza de pele, depilação, sobrancelhas" />
          <Field label="Horário de funcionamento" name="openingHours" placeholder="Segunda a sábado, 9h às 19h" />
          <Field label="Localização" name="location" placeholder="Batel, Curitiba - PR" />
          <Field label="Preços" name="prices" placeholder="A partir de R$ 120" />
          <Field label="Tom de voz" name="tone" placeholder="Acolhedor, claro e profissional" />
          <Field label="Link de agendamento" name="bookingLink" placeholder="https://cal.com/..." />
          <Field label="Passagem para humano" name="handoff" placeholder="Vou chamar uma especialista para te ajudar." />
          <div className="grid gap-2 md:col-span-2">
            <Label htmlFor="faqs">FAQs e perguntas de qualificação</Label>
            <Textarea id="faqs" placeholder="Liste perguntas frequentes e perguntas para qualificar o lead." />
          </div>
        </div>
        <Button className="mt-5">
          <Save className="h-4 w-4" />
          Salvar recepcionista
        </Button>
      </Card>
      <div className="grid gap-5">
        {receptionistConfigs.map((config) => (
          <ReceptionistFlowCard key={config.id} config={config} />
        ))}
      </div>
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

function PageTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">{description}</p>
    </div>
  );
}
