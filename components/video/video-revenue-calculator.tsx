"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/lib/utils";

export function VideoRevenueCalculator() {
  const [starterPerWeek, setStarterPerWeek] = useState(2);
  const [localPerMonth, setLocalPerMonth] = useState(2);
  const [systemPerMonth, setSystemPerMonth] = useState(1);
  const [maintenanceClients, setMaintenanceClients] = useState(3);
  const [addOnsPerMonth, setAddOnsPerMonth] = useState(4);
  const [averageAddOnPrice, setAverageAddOnPrice] = useState(397);

  const result = useMemo(() => {
    const starterRevenue = starterPerWeek * 497 * 4;
    const localRevenue = localPerMonth * 1497;
    const systemRevenue = systemPerMonth * 2997;
    const recurringRevenue = maintenanceClients * 1497;
    const upsellRevenue = addOnsPerMonth * averageAddOnPrice;
    const totalVideoRevenue =
      starterRevenue + localRevenue + systemRevenue + recurringRevenue + upsellRevenue;

    return {
      packageRevenue: starterRevenue + localRevenue + systemRevenue,
      recurringRevenue,
      upsellRevenue,
      totalVideoRevenue,
      averageDailyRevenue: totalVideoRevenue / 30,
      packagesFor500Day: Math.ceil((500 * 30) / 497)
    };
  }, [
    addOnsPerMonth,
    averageAddOnPrice,
    localPerMonth,
    maintenanceClients,
    starterPerWeek,
    systemPerMonth
  ]);

  return (
    <Card className="p-5">
      <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
        <Calculator className="h-5 w-5 text-primary" />
        Calculadora de receita com vídeos IA
      </h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <NumberField label="Reels IA Starter por semana" value={starterPerWeek} onChange={setStarterPerWeek} />
        <NumberField label="Pacote Vídeos IA Local por mês" value={localPerMonth} onChange={setLocalPerMonth} />
        <NumberField label="Sistema de Conteúdo com Vídeos IA por mês" value={systemPerMonth} onChange={setSystemPerMonth} />
        <NumberField label="Clientes Manutenção Pro + Vídeos IA" value={maintenanceClients} onChange={setMaintenanceClients} />
        <NumberField label="Add-ons de vídeo por mês" value={addOnsPerMonth} onChange={setAddOnsPerMonth} />
        <NumberField label="Ticket médio do add-on" value={averageAddOnPrice} onChange={setAverageAddOnPrice} />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Metric title="Receita com pacotes de vídeo" value={formatCurrency(result.packageRevenue)} />
        <Metric title="Receita recorrente de vídeo" value={formatCurrency(result.recurringRevenue)} />
        <Metric title="Upsell com add-ons" value={formatCurrency(result.upsellRevenue)} />
        <Metric title="Receita total de vídeo" value={formatCurrency(result.totalVideoRevenue)} />
        <Metric title="Média diária com vídeo" value={formatCurrency(result.averageDailyRevenue)} />
        <Metric title="Starter para R$500/dia" value={`${result.packagesFor500Day} por mês`} />
      </div>
      <div className="mt-5 grid gap-3 text-sm leading-6 text-slate-300 md:grid-cols-2">
        <p className="rounded-md border border-white/10 bg-white/[0.04] p-4">
          1 Reels IA Starter por dia a R$497 fica muito perto da meta diária de R$500.
        </p>
        <p className="rounded-md border border-white/10 bg-white/[0.04] p-4">
          1 Pacote Vídeos IA Local por semana a R$1.497 aumenta o ticket médio e pode gerar upsell para manutenção.
        </p>
      </div>
    </Card>
  );
}

function NumberField({
  label,
  value,
  onChange
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <Input
        type="number"
        min={0}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-2 text-xl font-black text-white">{value}</p>
    </div>
  );
}
