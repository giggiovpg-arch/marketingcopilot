import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell grid gap-8 text-sm text-slate-400 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="mb-3 text-base font-semibold text-white">MarketingCopilot</div>
          <p className="max-w-xl leading-6">
            Eu organizo seu Instagram, WhatsApp e Google para mais pessoas entrarem em contato com seu negócio.
          </p>
        </div>
        <div className="grid gap-2">
          <Link href="/precos" className="hover:text-white">
            Pacotes
          </Link>
          <Link href="/cadastro" className="hover:text-white">
            Cadastro
          </Link>
          <Link href="/login" className="hover:text-white">
            Login
          </Link>
        </div>
        <div className="grid gap-2">
          <Link href="/dashboard" className="hover:text-white">
            Admin
          </Link>
          <Link href="/cliente" className="hover:text-white">
            Portal do cliente
          </Link>
          <span>Mock mode quando chaves não existem.</span>
        </div>
      </div>
    </footer>
  );
}
