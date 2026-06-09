import { FileText, Pencil, Trash2 } from "lucide-react";

import { ClientStatusBadge } from "@/components/client-status-badge";
import { EmptyState } from "@/components/empty-state";
import { ClientForm } from "@/components/forms/client-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { clients } from "@/lib/mock-data";

export default function ClientsPage() {
  return (
    <div className="grid gap-8">
      <PageTitle
        eyebrow="Clientes"
        title="Gerencie entregas e materiais"
        description="Cadastre, edite, exclua e acompanhe cada negócio com pacote, status, notas, uploads e checklist final."
      />
      <Card className="p-5">
        <h2 className="text-lg font-semibold text-white">Adicionar cliente</h2>
        <div className="mt-5">
          <ClientForm />
        </div>
      </Card>
      {clients.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="Nenhum cliente cadastrado"
          description="Quando uma venda entrar, cadastre o negócio para iniciar onboarding, tarefas e entrega."
        />
      ) : (
        <div className="grid gap-4">
          {clients.map((client) => (
            <Card key={client.id} className="p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <ClientStatusBadge status={client.status} />
                  <h2 className="mt-3 text-xl font-semibold text-white">{client.businessName}</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    {client.niche} · {client.city} · {client.packagePurchased}
                  </p>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{client.notes}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm">
                    <Pencil className="h-4 w-4" />
                    Editar
                  </Button>
                  <Button variant="danger" size="sm">
                    <Trash2 className="h-4 w-4" />
                    Excluir
                  </Button>
                </div>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <Info title="Links" items={[client.instagramUrl, client.googleBusinessUrl, client.whatsapp]} />
                <Info title="Checklist final" items={client.checklist} />
                <Info title="Arquivos enviados" items={client.uploadedFiles} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function Info({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-3 grid gap-2 text-sm text-slate-300">
        {items.map((item) => (
          <li key={item} className="break-words">{item}</li>
        ))}
      </ul>
    </div>
  );
}

function PageTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">
        {description}
      </p>
    </div>
  );
}
