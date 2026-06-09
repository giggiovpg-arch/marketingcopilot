"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { adminNavItems } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="glass-panel sticky top-0 z-40 flex border-b border-white/10 md:h-screen md:w-72 md:flex-col md:border-b-0 md:border-r">
      <div className="flex w-full items-center justify-between gap-3 p-4 md:block">
        <Link href="/dashboard" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-black text-white">
            MC
          </span>
          <div className="hidden md:block">
            <p className="font-semibold text-white">MarketingCopilot</p>
            <p className="text-xs text-slate-400">Admin agency</p>
          </div>
        </Link>
        <Button variant="ghost" size="icon" aria-label="Sair" className="md:hidden">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-4 md:flex-1 md:flex-col md:overflow-visible">
        {adminNavItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-w-max items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white",
                active && "bg-primary/15 text-white ring-1 ring-primary/30"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="hidden border-t border-white/10 p-4 md:block">
        <p className="text-xs leading-5 text-slate-400">
          Área protegida em mock mode. Ative Supabase Auth para validar sessões reais.
        </p>
      </div>
    </aside>
  );
}
