import { Bot, CalendarCheck, MessageCircle, UserRoundCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ReceptionistConfig } from "@/lib/types";

export function ReceptionistFlowCard({ config }: { config: ReceptionistConfig }) {
  const generated = [
    {
      title: "Mensagem inicial",
      icon: MessageCircle,
      content: config.whatsappGreeting
    },
    {
      title: "Respostas de FAQ",
      icon: Bot,
      content: config.faqs
        .map((faq) => `${faq} Resposta: explicamos de forma simples e oferecemos o próximo passo pelo WhatsApp.`)
        .join("\n")
    },
    {
      title: "Fluxo de qualificação",
      icon: UserRoundCheck,
      content: config.qualificationQuestions.join("\n")
    },
    {
      title: "Confirmação de agendamento",
      icon: CalendarCheck,
      content: `Perfeito, seu atendimento foi encaminhado. Link de agenda: ${config.bookingLink}. Se precisar, ${config.humanHandoffMessage}`
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{config.businessName}</CardTitle>
        <p className="text-sm leading-6 text-slate-300">
          {config.toneOfVoice} · {config.openingHours} · {config.location}
        </p>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        {generated.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-md border border-white/10 bg-white/[0.04] p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-white">
                <Icon className="h-4 w-4 text-whatsapp" />
                {item.title}
              </p>
              <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-300">
                {item.content}
              </p>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
