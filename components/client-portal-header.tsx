import Link from "next/link";
import { FileCheck, UploadCloud } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ClientPortalHeader() {
  return (
    <header className="border-b border-white/10 bg-background/85 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between gap-3">
        <Link href="/cliente" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-whatsapp text-sm font-black text-slate-950">
            MC
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Portal do cliente</p>
            <p className="hidden text-xs text-slate-400 sm:block">Acompanhe sua entrega</p>
          </div>
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/cliente/onboarding" className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}>
            <UploadCloud className="h-4 w-4" />
            Onboarding
          </Link>
          <Link href="/cliente/entregas" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
            <FileCheck className="h-4 w-4" />
            Entregas
          </Link>
        </nav>
      </div>
    </header>
  );
}
