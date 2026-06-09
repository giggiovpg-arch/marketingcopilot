import type { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type DashboardMetricCardProps = {
  title: string;
  value: string;
  helper: string;
  icon: LucideIcon;
  tone?: string;
};

const toneClasses: Record<string, string> = {
  blue: "text-primary bg-primary/15",
  green: "text-whatsapp bg-whatsapp/15",
  violet: "text-violet bg-violet/15",
  amber: "text-amber bg-amber/15",
  rose: "text-rose bg-rose/15"
};

export function DashboardMetricCard({
  title,
  value,
  helper,
  icon: Icon,
  tone = "blue"
}: DashboardMetricCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-black text-white">{value}</p>
        </div>
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-md", toneClasses[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-300">{helper}</p>
    </Card>
  );
}
