import { ClientPortalHeader } from "@/components/client-portal-header";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <ClientPortalHeader />
      <main className="section-shell py-8">{children}</main>
    </div>
  );
}
