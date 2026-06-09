import { servicePackages } from "@/lib/mock-data";

export type PaymentProvider = "stripe" | "mercado-pago";

export type CheckoutRequest = {
  packageId: string;
  provider?: PaymentProvider;
  customerEmail?: string;
};

export async function createCheckoutSession({
  packageId,
  provider = "mercado-pago",
  customerEmail
}: CheckoutRequest) {
  const selectedPackage = servicePackages.find((item) => item.id === packageId);

  if (!selectedPackage) {
    throw new Error("Pacote não encontrado.");
  }

  const hasStripe = Boolean(process.env.STRIPE_SECRET_KEY);
  const hasMercadoPago = Boolean(process.env.MERCADO_PAGO_ACCESS_TOKEN);
  const shouldMock =
    provider === "stripe" ? !hasStripe : !hasMercadoPago;

  if (shouldMock) {
    return {
      mode: "mock" as const,
      provider,
      checkoutUrl: `/cadastro?pacote=${selectedPackage.id}`,
      message: `Checkout mock para ${selectedPackage.name}. Configure as chaves para ativar ${provider}.`,
      customerEmail
    };
  }

  return {
    mode: "ready" as const,
    provider,
    checkoutUrl: `/cadastro?pacote=${selectedPackage.id}`,
    message:
      "Adapter de pagamento pronto. Conecte a criação real de preferência/sessão no backend antes de cobrar clientes.",
    customerEmail
  };
}
