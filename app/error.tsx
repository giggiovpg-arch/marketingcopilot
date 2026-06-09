"use client";

import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Error({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="glass-card max-w-md rounded-lg p-6 text-center">
        <AlertTriangle className="mx-auto h-10 w-10 text-amber" />
        <h1 className="mt-4 text-xl font-semibold text-white">Algo saiu do fluxo.</h1>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Não foi possível carregar esta tela. Tente novamente em alguns segundos.
        </p>
        <Button onClick={reset} className="mt-5">
          Tentar novamente
        </Button>
      </div>
    </main>
  );
}
