import Link from "next/link";

import { AuthForm } from "@/components/forms/auth-form";
import { SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-shell grid min-h-[calc(100vh-4rem)] items-center py-12">
        <Card className="mx-auto w-full max-w-md p-6">
          <p className="eyebrow">Acesso protegido</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Entrar no MarketingCopilot</h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Acesse o admin da agência ou o portal do cliente. Sem Supabase configurado, o app valida em mock mode.
          </p>
          <div className="mt-6">
            <AuthForm mode="login" />
          </div>
          <p className="mt-5 text-sm text-slate-400">
            Ainda não tem acesso?{" "}
            <Link href="/cadastro" className="text-primary hover:text-blue-300">
              Começar cadastro
            </Link>
          </p>
        </Card>
      </main>
    </>
  );
}
