"use client";

import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function DashboardError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="glass-card max-w-md rounded-lg p-6 text-center">
        <AlertTriangle className="mx-auto h-10 w-10 text-amber" />
        <h1 className="mt-4 text-xl font-semibold text-white">Painel indisponível</h1>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Não foi possível carregar os dados do admin agora.
        </p>
        <Button onClick={reset} className="mt-5">
          Recarregar
        </Button>
      </div>
    </div>
  );
}
