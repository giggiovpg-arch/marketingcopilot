import { Badge } from "@/components/ui/badge";
import type { ClientStatus } from "@/lib/types";

const statusVariant: Record<ClientStatus, "default" | "green" | "violet" | "amber" | "rose" | "slate"> = {
  Novo: "default",
  "Em andamento": "amber",
  Revisão: "violet",
  Entregue: "green",
  Cancelado: "rose"
};

export function ClientStatusBadge({ status }: { status: ClientStatus }) {
  return <Badge variant={statusVariant[status]}>{status}</Badge>;
}
