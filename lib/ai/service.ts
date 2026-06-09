export type AIInput = {
  businessName?: string;
  niche?: string;
  city?: string;
  offer?: string;
  tone?: string;
  details?: string;
};

export type AIResult = {
  mode: "mock" | "real";
  provider: "openai" | "gemini" | "deepseek" | "mock";
  content: string;
};

const ptBRSystemPrompt =
  "Responda sempre em PT-BR, com linguagem direta para negócios locais brasileiros, foco em WhatsApp, Instagram, Google e geração de contatos.";

function getConfiguredProvider(): AIResult["provider"] {
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.DEEPSEEK_API_KEY) return "deepseek";
  return "mock";
}

async function generateText(task: string, input: AIInput): Promise<AIResult> {
  const provider = getConfiguredProvider();
  const prompt = `${ptBRSystemPrompt}\n\nTarefa: ${task}\n\nContexto: ${JSON.stringify(input, null, 2)}`;

  if (provider === "mock") {
    return {
      mode: "mock",
      provider,
      content: getMockOutput(task, input)
    };
  }

  if (provider === "openai") {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        input: prompt
      })
    });

    if (!response.ok) {
      throw new Error("Não foi possível gerar com OpenAI. Verifique a chave e o modelo configurado.");
    }

    const data = (await response.json()) as { output_text?: string };
    return {
      mode: "real",
      provider,
      content: data.output_text ?? getMockOutput(task, input)
    };
  }

  if (provider === "gemini") {
    return {
      mode: "real",
      provider,
      content:
        "Adapter Gemini configurado. Conecte o endpoint escolhido em lib/ai/service.ts mantendo este contrato de resposta em PT-BR."
    };
  }

  return {
    mode: "real",
    provider,
    content:
      "Adapter DeepSeek configurado. Conecte o endpoint escolhido em lib/ai/service.ts mantendo este contrato de resposta em PT-BR."
  };
}

function getMockOutput(task: string, input: AIInput) {
  const business = input.businessName ?? "seu negócio";
  const niche = input.niche ?? "negócio local";
  const city = input.city ? ` em ${input.city}` : "";
  const offer = input.offer ?? "atendimento rápido pelo WhatsApp";

  const outputs: Record<string, string> = {
    instagramBio: `${business} | ${niche}${city}\n${offer}\nChame no WhatsApp e receba orientação em poucos minutos.`,
    postIdeas: [
      `1. Mostre um problema comum que seu cliente sente antes de contratar ${business}.`,
      "2. Publique um antes/depois com contexto e CTA para orçamento.",
      "3. Grave um Reels respondendo a dúvida que mais trava a compra.",
      "4. Faça um post com prova social de cliente local.",
      "5. Crie uma oferta simples para esta semana com botão para WhatsApp."
    ].join("\n"),
    caption: `Seu próximo atendimento pode começar com uma conversa simples. No ${business}, você entende as opções, tira dúvidas e recebe um caminho claro antes de decidir. Chame no WhatsApp e fale com a equipe hoje.`,
    whatsappGreeting: `Oi! Obrigado por chamar o ${business}. Me conta o que você procura e em qual bairro você está? Assim já te envio a melhor opção e o próximo passo.`,
    competitorAnalysis: `Oportunidade para ${business}: deixar a oferta mais clara, colocar CTA direto para WhatsApp, organizar destaques e reforçar presença no Google com fotos recentes e respostas a avaliações.`,
    offerPositioning: `${business} ajuda clientes locais a resolverem ${offer} sem enrolação, com atendimento claro, rápido e profissional.`,
    clientPitch: `Vi que o ${business} pode receber mais contatos se Instagram, WhatsApp e Google trabalharem juntos. Tenho um pacote rápido para organizar isso e facilitar novas conversas com clientes da região.`,
    receptionistFAQ: `Pergunta: Como funciona o atendimento?\nResposta: Primeiro entendemos o que você precisa, depois indicamos o serviço ideal e, se fizer sentido, enviamos horários disponíveis para agendamento.`,
    growthPlan: `Plano de 30 dias para ${business}:\nSemana 1: ajustar bio, WhatsApp e Google.\nSemana 2: publicar prova social e dúvidas frequentes.\nSemana 3: criar oferta local com CTA forte.\nSemana 4: revisar leads, follow-ups e próximos anúncios.`,
    videoIdeas: `Ideias de vídeos curtos para ${business}:\n1. Dúvida comum antes de contratar ${niche}.\n2. Bastidor simples do atendimento.\n3. Explicação do próximo passo pelo WhatsApp.\n4. Prova social real com autorização.\n5. Oferta local sem promessa exagerada.`,
    videoScript: `Título: ${business} explica ${offer}\nHook: Tem dúvida sobre ${offer}? Veja o caminho certo antes de decidir.\nCena 1: mostrar o local ou asset autorizado.\nCena 2: apresentar a dúvida do cliente.\nCena 3: explicar a solução de forma simples.\nCena 4: fechar com CTA para WhatsApp.\nNota: revisar direitos de imagem, música, preços e promessas antes de publicar.`,
    videoShotList: `Lista de cenas:\n- Fachada ou ambiente autorizado.\n- Detalhe do serviço sem expor pessoas sem consentimento.\n- Texto na tela com a dúvida principal.\n- Cena final com WhatsApp e próxima ação.`,
    videoVoiceover: `Se você procura ${offer}, talvez esteja em dúvida sobre o próximo passo. No ${business}, a equipe explica com clareza e orienta você pelo WhatsApp, sem promessa falsa e com atendimento profissional.`,
    videoBrief: `Briefing de vídeo para ${business}: formato vertical 9:16, duração sugerida de 30 segundos, tom profissional e local, usar apenas materiais próprios/licenciados, CTA para WhatsApp e revisão humana antes de publicar.`
  };

  return outputs[task] ?? outputs.growthPlan;
}

export function generateInstagramBio(input: AIInput) {
  return generateText("instagramBio", input);
}

export function generatePostIdeas(input: AIInput) {
  return generateText("postIdeas", input);
}

export function generateCaption(input: AIInput) {
  return generateText("caption", input);
}

export function generateWhatsAppGreeting(input: AIInput) {
  return generateText("whatsappGreeting", input);
}

export function generateCompetitorAnalysis(input: AIInput) {
  return generateText("competitorAnalysis", input);
}

export function generateOfferPositioning(input: AIInput) {
  return generateText("offerPositioning", input);
}

export function generateClientPitch(input: AIInput) {
  return generateText("clientPitch", input);
}

export function generateReceptionistFAQ(input: AIInput) {
  return generateText("receptionistFAQ", input);
}

export function generate30DayGrowthPlan(input: AIInput) {
  return generateText("growthPlan", input);
}

export function generateVideoIdeas(input: AIInput) {
  return generateText("videoIdeas", input);
}

export function generateVideoScript(input: AIInput) {
  return generateText("videoScript", input);
}

export function generateVideoShotList(input: AIInput) {
  return generateText("videoShotList", input);
}

export function generateVideoVoiceover(input: AIInput) {
  return generateText("videoVoiceover", input);
}

export function generateVideoBrief(input: AIInput) {
  return generateText("videoBrief", input);
}
