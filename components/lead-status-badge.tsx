import { Badge } from "@/components/ui/badge";
import type { LeadStatus } from "@/lib/types";

const statusVariant: Record<LeadStatus, "default" | "green" | "violet" | "amber" | "rose" | "slate"> = {
  Novo: "default",
  Contatado: "amber",
  Reunião: "violet",
  "Proposta enviada": "slate",
  Fechado: "green",
  Perdido: "rose"
};

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  return <Badge variant={statusVariant[status]}>{status}</Badge>;
}
