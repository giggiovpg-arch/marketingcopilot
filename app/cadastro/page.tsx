import Link from "next/link";

import { AuthForm } from "@/components/forms/auth-form";
import { SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";

export default function SignupPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-shell grid min-h-[calc(100vh-4rem)] items-center py-12">
        <Card className="mx-auto w-full max-w-md p-6">
          <p className="eyebrow">Comece agora</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Contratar pacote</h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Preencha os dados iniciais para começar sua presença digital profissional. O checkout real entra quando Stripe ou Mercado Pago forem conectados.
          </p>
          <div className="mt-6">
            <AuthForm mode="signup" />
          </div>
          <p className="mt-5 text-sm text-slate-400">
            Já tem acesso?{" "}
            <Link href="/login" className="text-primary hover:text-blue-300">
              Entrar
            </Link>
          </p>
        </Card>
      </main>
    </>
  );
}
