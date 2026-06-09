import { OnboardingForm } from "@/components/forms/onboarding-form";
import { Card } from "@/components/ui/card";

export default function ClientOnboardingPage() {
  return (
    <div className="grid gap-8">
      <div>
        <p className="eyebrow">Onboarding</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
          Envie as informações do seu negócio
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">
          Quanto mais claro for o contexto, mais objetiva fica a entrega de Instagram, WhatsApp e Google.
        </p>
      </div>
      <Card className="p-5">
        <OnboardingForm />
      </Card>
    </div>
  );
}
