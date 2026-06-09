import {
  Bot,
  CalendarDays,
  Captions,
  Clapperboard,
  ClipboardList,
  Compass,
  MessageCircle,
  Radar,
  Search,
  Sparkles,
  Target,
  Users,
  Video,
  Wand2
} from "lucide-react";

import type {
  AITool,
  Client,
  CompetitorAnalysis,
  FinderLead,
  GeneratedAsset,
  Lead,
  ReceptionistConfig,
  ServicePackage,
  VideoGeneratorSettings,
  VideoProject,
  VideoRenderJob
} from "@/lib/types";

export const servicePackages: ServicePackage[] = [
  {
    id: "express",
    name: "Presença Digital Express",
    price: 497,
    delivery: "até 48 horas",
    bestFor: "negócios pequenos que precisam arrumar o básico rápido",
    included: [
      "Instagram bio otimizada",
      "Link direto para WhatsApp",
      "Destaques organizados",
      "5 ideias de posts",
      "WhatsApp Business configurado",
      "Perfil do Google revisado",
      "Mini análise de concorrentes"
    ],
    video: {
      includesAI: "Opcional",
      scripts: "3 roteiros como add-on",
      automaticGeneration: "Se integração ativa",
      humanReview: "Sim"
    }
  },
  {
    id: "pro",
    name: "Marketing Local Pro",
    price: 997,
    delivery: "até 5 dias",
    bestFor: "negócios que querem presença mais forte e captação constante",
    badge: "Mais vendido",
    featured: true,
    included: [
      "Tudo do pacote Express",
      "10 posts ou ideias de Reels",
      "Calendário de conteúdo de 14 dias",
      "Análise de 3 concorrentes locais",
      "Sugestões de anúncios para Instagram",
      "CRM simples para organizar contatos",
      "Script de atendimento para WhatsApp",
      "Página simples de captura de leads",
      "4 roteiros de vídeos curtos por mês em manutenção Pro"
    ],
    video: {
      includesAI: "Sim",
      scripts: "4 por mês na manutenção",
      automaticGeneration: "Se integração ativa",
      humanReview: "Sim"
    }
  },
  {
    id: "growth-ai",
    name: "Crescimento com IA",
    price: 1997,
    delivery: "até 7 dias",
    bestFor: "negócios que querem automação, atendimento e crescimento",
    included: [
      "Tudo do pacote Pro",
      "IA recepcionista para responder perguntas frequentes",
      "Funil de atendimento no WhatsApp",
      "CRM completo com status de leads",
      "Dashboard de métricas",
      "Análise avançada de concorrentes",
      "Sugestões de campanhas pagas",
      "Gerador de posts com IA",
      "Gerador de respostas para clientes",
      "Plano de crescimento de 30 dias",
      "Ideias de vídeos baseadas em concorrentes, CRM e dúvidas frequentes",
      "Fluxo para transformar perguntas frequentes em vídeos curtos"
    ],
    video: {
      includesAI: "Sim",
      scripts: "10 roteiros em pacote premium",
      automaticGeneration: "Se integração ativa",
      humanReview: "Sim"
    }
  },
  {
    id: "reels-ai-starter",
    name: "Reels IA Starter",
    price: 497,
    delivery: "até 72 horas",
    bestFor: "negócios que querem começar a postar vídeos curtos, mas não sabem o que gravar",
    badge: "Vídeos IA",
    included: [
      "5 ideias de Reels",
      "3 roteiros completos",
      "3 legendas prontas",
      "3 chamadas para WhatsApp",
      "3 listas de cenas",
      "Sugestões de B-roll",
      "Checklist de gravação pelo cliente",
      "Brief exportável para ferramenta de vídeo IA"
    ],
    video: {
      includesAI: "Sim",
      scripts: "3",
      automaticGeneration: "Não",
      humanReview: "Sim"
    }
  },
  {
    id: "videos-ai-local",
    name: "Pacote Vídeos IA Local",
    price: 1497,
    delivery: "até 7 dias",
    bestFor: "negócios locais que querem uma sequência de vídeos curtos para Instagram, TikTok, Shorts e WhatsApp",
    badge: "Conteúdo",
    included: [
      "10 ideias de vídeos curtos",
      "8 roteiros completos",
      "8 legendas prontas",
      "8 chamadas para WhatsApp",
      "8 listas de cenas",
      "Sugestões de B-roll e narração",
      "Textos para legendas na tela",
      "Briefs exportáveis para geração em IA",
      "Calendário de publicação de 15 dias",
      "Checklist de aprovação antes de postar"
    ],
    video: {
      includesAI: "Sim",
      scripts: "8",
      automaticGeneration: "Se integração ativa",
      humanReview: "Sim"
    }
  },
  {
    id: "video-content-system",
    name: "Sistema de Conteúdo com Vídeos IA",
    price: 2997,
    delivery: "até 10 dias",
    bestFor: "negócios que querem transformar dúvidas, concorrência e atendimento em uma máquina simples de conteúdo",
    badge: "Vídeos IA / Premium",
    included: [
      "Diagnóstico de conteúdo atual",
      "Análise de vídeos de concorrentes usando informações públicas",
      "Mapa de oportunidades de vídeo",
      "20 ideias de vídeos",
      "12 roteiros completos",
      "12 legendas prontas",
      "12 listas de cenas",
      "12 textos de narração",
      "12 chamadas para WhatsApp",
      "Calendário de publicação de 30 dias",
      "Biblioteca de temas por categoria",
      "Briefs prontos para geração em IA",
      "Configuração opcional do endpoint de vídeo, se disponível",
      "Treinamento rápido para usar o sistema"
    ],
    video: {
      includesAI: "Sim",
      scripts: "12",
      automaticGeneration: "Se integração ativa",
      humanReview: "Sim"
    }
  }
];

export const aiTools: AITool[] = [
  {
    title: "Gerador de posts para Instagram",
    description: "Ideias prontas para vender serviços locais sem parecer postagem genérica.",
    icon: Wand2
  },
  {
    title: "Gerador de legendas",
    description: "Legendas em PT-BR com CTA para WhatsApp, prova social e oferta clara.",
    icon: Captions
  },
  {
    title: "Gerador de bio profissional",
    description: "Bio curta, direta e organizada para transformar visitas em conversas.",
    icon: Sparkles
  },
  {
    title: "Gerador de resposta para WhatsApp",
    description: "Mensagens de atendimento, follow-up e confirmação com tom humano.",
    icon: MessageCircle
  },
  {
    title: "Analisador de concorrentes",
    description: "Leitura manual/API-ready de pontos fracos, oportunidades e posicionamento.",
    icon: Radar
  },
  {
    title: "Criador de oferta local",
    description: "Transforma serviço comum em oferta fácil de entender e contratar.",
    icon: Target
  },
  {
    title: "Criador de calendário de conteúdo",
    description: "Plano de 14 ou 30 dias para manter presença digital consistente.",
    icon: CalendarDays
  },
  {
    title: "IA recepcionista",
    description: "Fluxos de perguntas frequentes, qualificação e passagem para humano.",
    icon: Bot
  },
  {
    title: "Finder de clientes locais",
    description: "Cadastro manual e adapters preparados para Google Places, Instagram e sites públicos.",
    icon: Search
  },
  {
    title: "Gerador de Vídeos IA",
    description: "Roteiros, cenas, narração, legendas e briefing JSON para Reels, Shorts e vídeos curtos.",
    icon: Clapperboard
  }
];

export const dashboardMetrics = [
  { title: "Total de clientes", value: "24", helper: "+4 este mês", tone: "blue" },
  { title: "Leads novos", value: "38", helper: "12 aguardando contato", tone: "green" },
  { title: "Pacotes vendidos", value: "17", helper: "R$ 18.431 em pipeline", tone: "violet" },
  { title: "Receita estimada", value: "R$ 42,8 mil", helper: "base mock para desenvolvimento", tone: "amber" },
  { title: "Tarefas pendentes", value: "31", helper: "8 vencem hoje", tone: "rose" },
  { title: "Clientes em andamento", value: "9", helper: "3 em revisão final", tone: "blue" }
];

export const videoDashboardMetrics = [
  { title: "Ideias de vídeos geradas", value: "86", helper: "32 viraram roteiros", tone: "violet" },
  { title: "Roteiros de vídeos gerados", value: "41", helper: "12 em revisão humana", tone: "blue" },
  { title: "Projetos de vídeo ativos", value: "9", helper: "4 aguardam aprovação do cliente", tone: "green" },
  { title: "Vídeos enviados para renderização", value: "3", helper: "apenas quando integração está ativa", tone: "amber" },
  { title: "Vídeos prontos", value: "2", helper: "com URL real ou arquivo final", tone: "green" },
  { title: "Pacotes de vídeo vendidos", value: "7", helper: "Starter, Local e Sistema", tone: "violet" },
  { title: "Receita com vídeos IA", value: "R$ 11,9 mil", helper: "inclui add-ons e pacotes", tone: "amber" },
  { title: "Clientes com oportunidade de vídeo", value: "14", helper: "perfil visual ou dúvidas frequentes", tone: "rose" },
  { title: "Manutenções com vídeos IA", value: "5", helper: "recorrência mensal com roteiros", tone: "blue" },
  { title: "Erros de renderização", value: "1", helper: "revisar endpoint e payload", tone: "rose" }
];

export const clients: Client[] = [
  {
    id: "cli-001",
    businessName: "Clínica Sorriso Vila Mariana",
    niche: "Clínica odontológica",
    city: "São Paulo, SP",
    instagramUrl: "https://instagram.com/clinicasorriso",
    whatsapp: "+55 11 98888-1100",
    googleBusinessUrl: "https://maps.google.com/?cid=clinica-sorriso",
    packagePurchased: "Marketing Local Pro",
    status: "Em andamento",
    notes: "Cliente quer destacar implantes e atendimento infantil.",
    uploadedFiles: ["logo-clinica.png", "fachada.jpg", "antes-depois.zip"],
    checklist: [
      "Bio aprovada",
      "Link WhatsApp revisado",
      "Calendário em produção",
      "Entrega final pendente"
    ]
  },
  {
    id: "cli-002",
    businessName: "Studio Bela Pele",
    niche: "Estética",
    city: "Curitiba, PR",
    instagramUrl: "https://instagram.com/studiobelapele",
    whatsapp: "+55 41 97777-2200",
    googleBusinessUrl: "https://maps.google.com/?cid=bela-pele",
    packagePurchased: "Crescimento com IA",
    status: "Revisão",
    notes: "Revisar perguntas frequentes sobre limpeza de pele e depilação.",
    uploadedFiles: ["paleta.pdf", "fotos-procedimentos.zip"],
    checklist: ["Onboarding completo", "IA recepcionista criada", "Dashboard revisado"]
  },
  {
    id: "cli-003",
    businessName: "Oficina Rápida Centro",
    niche: "Oficina mecânica",
    city: "Belo Horizonte, MG",
    instagramUrl: "https://instagram.com/oficinarapida",
    whatsapp: "+55 31 96666-3300",
    googleBusinessUrl: "https://maps.google.com/?cid=oficina-rapida",
    packagePurchased: "Presença Digital Express",
    status: "Entregue",
    notes: "Entrega focada em revisão, troca de óleo e freios.",
    uploadedFiles: ["logo.svg", "foto-equipe.jpg"],
    checklist: ["Bio entregue", "Mensagem WhatsApp entregue", "Ideias de posts entregues"]
  }
];

export const leads: Lead[] = [
  {
    id: "lead-001",
    leadName: "Mariana Alves",
    businessName: "Flor de Sal Restaurante",
    phone: "+55 85 99999-2121",
    email: "mariana@flordesal.com.br",
    source: "Instagram",
    status: "Proposta enviada",
    estimatedValue: 997,
    followUpDate: "2026-06-11",
    notes: "Perfil bonito, mas sem link direto para reservas.",
    aiSuggestedNextAction: "Enviar áudio curto mostrando como o WhatsApp pode aumentar reservas no almoço.",
    hasVideoOpportunity: true,
    videoPackageSuggested: "Pacote Vídeos IA Local",
    videoIdeasGenerated: 6,
    videoProjectsCount: 1,
    lastVideoProjectDate: "2026-06-08",
    videoMaintenanceOpportunity: true
  },
  {
    id: "lead-002",
    leadName: "Rafael Nunes",
    businessName: "Barbearia Nunes",
    phone: "+55 21 98888-4545",
    email: "contato@barbearianunes.com.br",
    source: "Google",
    status: "Contatado",
    estimatedValue: 497,
    followUpDate: "2026-06-10",
    notes: "Google com poucas fotos recentes e bio confusa no Instagram.",
    aiSuggestedNextAction: "Mandar diagnóstico visual com 3 ajustes rápidos para gerar agendamentos.",
    hasVideoOpportunity: true,
    videoPackageSuggested: "Reels IA Starter",
    videoIdeasGenerated: 3,
    videoProjectsCount: 0,
    lastVideoProjectDate: "",
    videoMaintenanceOpportunity: false
  },
  {
    id: "lead-003",
    leadName: "Camila Prado",
    businessName: "Prado Pilates",
    phone: "+55 61 97777-9898",
    email: "camila@pradopilates.com.br",
    source: "Indicação",
    status: "Reunião",
    estimatedValue: 1997,
    followUpDate: "2026-06-12",
    notes: "Busca automação para tirar dúvidas e qualificar alunos.",
    aiSuggestedNextAction: "Preparar proposta do Crescimento com IA com exemplo de fluxo de triagem.",
    hasVideoOpportunity: true,
    videoPackageSuggested: "Sistema de Conteúdo com Vídeos IA",
    videoIdeasGenerated: 9,
    videoProjectsCount: 2,
    lastVideoProjectDate: "2026-06-07",
    videoMaintenanceOpportunity: true
  }
];

export const finderLeads: FinderLead[] = [
  {
    id: "finder-001",
    niche: "Pet shop",
    city: "Campinas, SP",
    businessName: "Mundo Pet Cambuí",
    instagramUrl: "https://instagram.com/mundopetcambui",
    googleProfileUrl: "https://maps.google.com/?cid=mundo-pet",
    whatsapp: "+55 19 98888-4040",
    website: "https://mundopetcambui.com.br",
    leadScore: 84,
    weaknessDetected: "Bio sem promessa clara e WhatsApp escondido em link genérico.",
    suggestedPitch: "Posso arrumar sua bio, botão de WhatsApp e Google para mais tutores chamarem direto.",
    videoSignals: [
      "Negócio visual com pets, banho e tosa",
      "Muitos posts estáticos",
      "Cliente precisa explicar serviços e rotina"
    ],
    suggestedVideoPackages: ["Reels IA Starter", "Pacote Vídeos IA Local"],
    videoOpportunityExplanation:
      "Esse negócio pode ser uma boa oportunidade para vídeos IA porque depende de conteúdo visual, recebe dúvidas frequentes e concorrentes costumam usar Reels para mostrar bastidores."
  },
  {
    id: "finder-002",
    niche: "Academia",
    city: "Recife, PE",
    businessName: "Fit Boa Viagem",
    instagramUrl: "https://instagram.com/fitboaviagem",
    googleProfileUrl: "https://maps.google.com/?cid=fit-boa-viagem",
    whatsapp: "+55 81 97777-1010",
    website: "https://fitboaviagem.com.br",
    leadScore: 76,
    weaknessDetected: "Muitas postagens de rotina, pouca oferta e CTA fraco para matrícula.",
    suggestedPitch: "Tenho um pacote rápido para transformar visitas do Instagram em conversas de matrícula.",
    videoSignals: [
      "Instagram sem Reels recentes",
      "Concorrentes usam vídeos melhor",
      "Dúvidas sobre planos e horários podem virar vídeos"
    ],
    suggestedVideoPackages: ["Pacote Vídeos IA Local", "Manutenção Mensal Pro + Vídeos IA"],
    videoOpportunityExplanation:
      "Esse negócio pode ser uma boa oportunidade para vídeos IA porque precisa gerar confiança, explicar planos e manter frequência visual sem prometer resultado."
  }
];

export const competitorAnalyses: CompetitorAnalysis[] = [
  {
    id: "comp-001",
    competitorUrl: "https://instagram.com/concorrenteestetica",
    businessName: "Concorrente Estética Premium",
    instagramBioQuality: "Boa promessa, mas sem segmentar bairro ou diferenciais.",
    offerClarity: "Oferta aparece em posts soltos, não na bio.",
    whatsappCta: "CTA existe, porém não explica o próximo passo.",
    googlePresence: "Perfil ativo com fotos antigas e poucas respostas a avaliações.",
    contentConsistency: "Posta 2 vezes por semana, com excesso de antes/depois sem contexto.",
    reviewCountPlaceholder: "Placeholder para contagem via Google Places API.",
    postingIdeas: [
      "Reels comparando dúvidas comuns antes do agendamento",
      "Carrossel com valores de entrada e benefícios",
      "Depoimento curto com CTA para avaliação"
    ],
    weaknesses: ["Pouca clareza de preço", "Sem prova local forte", "Destaques desorganizados"],
    opportunities: ["Destacar bairro", "Criar oferta de primeira visita", "Responder avaliações recentes"],
    suggestedPositioning: "Atendimento estético claro, rápido e consultivo para quem quer agendar sem enrolação.",
    videoAnalysis: {
      usesReels: true,
      videoFrequency: "2 a 3 Reels por semana",
      videoTypes: ["Bastidores", "Dúvidas frequentes", "Antes/depois autorizado", "Prova social real"],
      hookQuality: "Hooks bons, mas pouco locais e sem promessa de bairro.",
      captionClarity: "Legendas explicam o procedimento, porém nem sempre terminam com CTA.",
      whatsAppCalls: "CTA aparece em alguns vídeos, mas sem orientar o próximo passo.",
      socialProofUse: "Usa depoimentos, mas poderia deixar consentimento e contexto mais claros.",
      behindTheScenesUse: "Mostra bastidores com boa frequência.",
      educationalVideoUse: "Falta transformar dúvidas repetidas em séries educativas.",
      opportunitiesForClient: [
        "Criar série de dúvidas comuns antes da primeira visita",
        "Usar bastidores sem prometer resultado estético",
        "Mostrar processo de agendamento pelo WhatsApp"
      ],
      scores: {
        frequency: 4,
        clarity: 3,
        hooks: 3,
        cta: 2,
        socialProof: 3,
        differentiation: 2
      },
      videoOpportunities: [
        "Vídeo: O que perguntar antes de agendar limpeza de pele",
        "Vídeo: Como funciona a avaliação inicial",
        "Vídeo: Bastidores da preparação da sala",
        "Vídeo: Mitos sobre depilação a laser",
        "Vídeo: Como chamar no WhatsApp e receber orientação"
      ],
      gapBasedScripts: [
        "Hook: Está pensando em fazer limpeza de pele? Antes de agendar, veja estes 3 pontos.",
        "Hook: Você não precisa escolher o procedimento sozinho. Primeiro vem a avaliação.",
        "Hook: Quer agendar sem dúvida? Veja como funciona o atendimento pelo WhatsApp."
      ],
      sevenDayPlan: [
        "Dia 1: dúvida comum",
        "Dia 2: bastidor autorizado",
        "Dia 3: oferta com CTA",
        "Dia 4: prova social real",
        "Dia 5: explicação de serviço",
        "Dia 6: endereço e horários",
        "Dia 7: chamada para avaliação"
      ],
      suggestedVideoPackage: "Pacote Vídeos IA Local"
    }
  }
];

export const receptionistConfigs: ReceptionistConfig[] = [
  {
    id: "rec-001",
    businessName: "Studio Bela Pele",
    services: ["Limpeza de pele", "Depilação a laser", "Design de sobrancelhas"],
    openingHours: "Segunda a sábado, das 9h às 19h",
    location: "Batel, Curitiba - PR",
    prices: "Sessões a partir de R$ 120; pacotes sob avaliação.",
    faqs: [
      "A limpeza de pele dói?",
      "Precisa marcar avaliação?",
      "Quais formas de pagamento?"
    ],
    toneOfVoice: "Acolhedor, claro e profissional",
    whatsappGreeting:
      "Oi! Que bom receber sua mensagem. Sou a assistente do Studio Bela Pele e vou te ajudar a escolher o melhor atendimento.",
    qualificationQuestions: [
      "Qual procedimento você procura?",
      "Você prefere atendimento durante a semana ou sábado?",
      "É sua primeira vez no Studio Bela Pele?"
    ],
    bookingLink: "https://cal.com/studio-bela-pele",
    humanHandoffMessage:
      "Perfeito. Vou passar sua conversa para uma especialista finalizar os horários disponíveis com você."
  }
];

export const generatedAssets: GeneratedAsset[] = [
  {
    id: "asset-001",
    title: "Mensagem inicial para WhatsApp",
    type: "whatsapp",
    content:
      "Oi! Obrigado por chamar. Me conta qual serviço você procura e em qual bairro você está? Assim já te respondo com a melhor opção e próximos horários."
  },
  {
    id: "asset-002",
    title: "Bio de Instagram otimizada",
    type: "instagram",
    content:
      "Clínica odontológica na Vila Mariana | Implantes, estética e atendimento infantil | Agende sua avaliação pelo WhatsApp."
  },
  {
    id: "asset-003",
    title: "Plano de crescimento de 30 dias",
    type: "growth",
    content:
      "Semana 1: arrumar bio, destaques e Google. Semana 2: publicar prova social. Semana 3: rodar oferta local. Semana 4: follow-up dos leads e ajustes por métrica."
  }
];

export const onboardingChecklist = [
  "Dados do negócio recebidos",
  "Links de Instagram, WhatsApp e Google validados",
  "Materiais visuais enviados",
  "Concorrentes informados",
  "Entrega final revisada"
];

export const videoDisclaimer =
  "Os vídeos gerados por IA devem ser revisados antes da publicação. Use apenas materiais próprios, licenciados ou autorizados. Não crie promessas falsas, depoimentos falsos, resultados inventados ou imitações de pessoas sem consentimento.";

export const videoObjectives = [
  "Atrair contatos no WhatsApp",
  "Explicar serviço",
  "Mostrar bastidores",
  "Gerar confiança",
  "Responder dúvida comum",
  "Divulgar oferta",
  "Pedir avaliação",
  "Reativar clientes antigos",
  "Comparar diferenciais",
  "Anunciar agenda aberta"
];

export const videoChannels = [
  "Instagram Reels",
  "TikTok",
  "YouTube Shorts",
  "Status do WhatsApp",
  "Stories",
  "Google Business Profile post"
];

export const videoTypes = [
  "Vídeo de apresentação",
  "Vídeo de oferta",
  "Vídeo de prova social",
  "Vídeo educativo",
  "Vídeo de bastidores",
  "Vídeo de antes e depois, quando permitido",
  "Vídeo de dúvidas frequentes",
  "Vídeo de chamada para WhatsApp",
  "Vídeo de avaliação/depoimento real",
  "Vídeo de comparação ética",
  "Vídeo de promoção da semana",
  "Vídeo de agenda aberta",
  "Vídeo de reativação de clientes"
];

export const videoFormats = ["Vertical 9:16", "Square 1:1", "Horizontal 16:9"];
export const videoDurations = ["15 segundos", "30 segundos", "45 segundos", "60 segundos"];
export const videoTones = [
  "Profissional",
  "Amigável",
  "Direto",
  "Premium",
  "Educativo",
  "Urgente, sem exagero",
  "Local e próximo",
  "Elegante",
  "Descontraído"
];
export const voiceoverStyles = [
  "Sem narração",
  "Narração masculina",
  "Narração feminina",
  "Narração neutra",
  "Cliente grava a voz",
  "Texto para TTS externo"
];
export const musicStyles = [
  "Sem música",
  "Leve",
  "Corporativa",
  "Energética",
  "Local/comercial",
  "Premium",
  "Calma",
  "Alegre"
];
export const videoCtaOptions = [
  "Chame no WhatsApp",
  "Peça um orçamento",
  "Agende seu horário",
  "Veja disponibilidade",
  "Fale com a equipe",
  "Conheça nossos serviços",
  "Envie sua dúvida",
  "Clique no link da bio",
  "Veja nosso endereço no Google"
];

export const videoAddOns = [
  { name: "Roteiro de Reels IA", price: "+R$197" },
  { name: "3 roteiros de Reels IA", price: "+R$397" },
  { name: "Pacote 5 vídeos curtos IA", price: "+R$997" },
  { name: "Pacote 10 vídeos curtos IA", price: "+R$1.797" },
  { name: "Calendário de 30 dias com vídeos IA", price: "+R$1.497" },
  { name: "Configuração de Gerador de Vídeos IA", price: "+R$1.497" },
  { name: "Sistema de vídeos + CRM + IA", price: "+R$2.497" },
  { name: "Manutenção mensal com vídeos IA", price: "+R$997/mês adicional" }
];

export const videoPackageComparison = [
  ["Diagnóstico Rápido", "Opcional", "1 ideia", "Não", "Simples"],
  ["Instagram Arrumado", "Opcional", "1", "Não", "Simples"],
  ["WhatsApp que Vende", "Opcional", "1", "Não", "Simples"],
  ["Google + Avaliações", "Opcional", "1", "Não", "Simples"],
  ["Plano 7 Dias de Conteúdo", "Sim", "2", "Não", "Sim"],
  ["Presença Digital Express", "Opcional", "3", "Se integração ativa", "Sim"],
  ["Análise de Concorrentes Local", "Opcional", "3 ideias", "Não", "Sim"],
  ["Presença Digital Profissional", "Sim", "3", "Se integração ativa", "Sim"],
  ["Análise Competitiva + Plano de Ação", "Sim", "5 ideias, 3 roteiros", "Não", "Sim"],
  ["Pacote Completo Local", "Sim", "5", "Se integração ativa", "Sim"],
  ["Sistema Local CRM + IA", "Opcional", "vídeos de atendimento", "Se integração ativa", "Sim"],
  ["Sistema Local Premium", "Sim", "10", "Se integração ativa", "Sim"],
  ["Manutenção Mensal Essencial", "Opcional", "2 por mês", "Não", "Sim"],
  ["Manutenção Mensal Pro", "Sim", "4 por mês", "Se integração ativa", "Sim"],
  ["Manutenção Mensal Pro + Vídeos IA", "Sim", "8 por mês", "Se integração ativa", "Sim"],
  ["Reels IA Starter", "Sim", "3", "Não", "Sim"],
  ["Pacote Vídeos IA Local", "Sim", "8", "Se integração ativa", "Sim"],
  ["Sistema de Conteúdo com Vídeos IA", "Sim", "12", "Se integração ativa", "Sim"]
];

export const videoProjects: VideoProject[] = [
  {
    id: "video-001",
    leadId: "lead-003",
    clientName: "Prado Pilates",
    niche: "Pilates",
    city: "Brasília, DF",
    packageName: "Sistema de Conteúdo com Vídeos IA",
    objective: "Responder dúvida comum",
    videoType: "Vídeo educativo",
    channel: "Instagram Reels",
    format: "Vertical 9:16",
    duration: "30 segundos",
    tone: "Educativo",
    voiceoverStyle: "Texto para TTS externo",
    subtitleStyle: "Legenda clara com alto contraste",
    musicStyle: "Leve",
    mainProblem: "A pessoa não sabe se pilates é indicado para dor nas costas.",
    solution: "Explicar quando buscar avaliação e como funciona a primeira conversa.",
    businessDifferential: "Atendimento individualizado e acompanhamento próximo.",
    proofPoint: "Equipe especializada e rotina de avaliação antes das aulas.",
    callToAction: "Chame no WhatsApp",
    restrictions: "Não prometer cura, melhora garantida ou resultado médico.",
    forbiddenWords: "cura, garantia, resultado definitivo",
    requiredInfo: "Endereço, horários disponíveis e link do WhatsApp.",
    hook: "Dor nas costas e dúvida se pilates ajuda? Antes de decidir, veja isto.",
    script:
      "Cena 1: profissional arrumando o estúdio. Cena 2: texto na tela com dúvida comum. Cena 3: explicação simples sobre avaliação. Cena 4: CTA para WhatsApp.",
    scenes: [
      "Fachada ou sala do estúdio com luz natural",
      "Detalhe de equipamento, sem expor alunos sem consentimento",
      "Profissional apontando checklist na tela",
      "Tela final com chamada para WhatsApp"
    ],
    voiceoverText:
      "Se você sente dor nas costas e está em dúvida sobre pilates, o primeiro passo não é escolher um pacote. É entender seu caso com uma avaliação responsável.",
    onScreenText: [
      "Pilates para dor nas costas?",
      "Primeiro: avaliação",
      "Sem promessa falsa",
      "Chame no WhatsApp"
    ],
    subtitles: [
      "Se você sente dor nas costas...",
      "o primeiro passo é uma avaliação responsável.",
      "Fale com a equipe pelo WhatsApp."
    ],
    brollSuggestions: ["Sala organizada", "Equipamentos", "Agenda", "Profissional preparando aula"],
    assetChecklist: ["Logo", "Fotos do espaço", "Vídeos próprios do estúdio", "Música licenciada"],
    caption:
      "Tem dúvida se pilates faz sentido para você? Fale com a equipe e entenda o próximo passo com responsabilidade.",
    hashtags: ["#pilatesbrasilia", "#pilates", "#saudecomresponsabilidade", "#negociolocal"],
    complianceNotes: [
      "Não prometer cura ou resultado de saúde",
      "Usar apenas imagens autorizadas",
      "Revisar horários e preços antes de publicar"
    ],
    approvalChecklist: [
      "Informações do cliente estão corretas",
      "Nenhuma promessa falsa foi feita",
      "Nenhum resultado foi inventado",
      "Imagens e vídeos têm permissão de uso",
      "Música é licenciada ou autorizada",
      "Depoimentos são reais",
      "Antes/depois é permitido e verdadeiro",
      "Preços e horários foram confirmados",
      "CTA está claro",
      "Cliente aprovou o conteúdo"
    ],
    status: "Rascunho",
    provider: "Manual export only",
    createdAt: "2026-06-08",
    updatedAt: "2026-06-09"
  }
];

export const videoGeneratorSettings: VideoGeneratorSettings = {
  id: "video-settings-001",
  providerName: "Manual export only",
  apiBaseUrl: "",
  apiKey: "",
  defaultLanguage: "pt-BR",
  defaultFormat: "Vertical 9:16",
  defaultVoice: "Texto para TTS externo",
  defaultMusicStyle: "Leve",
  defaultAssetSource: "Materiais próprios, licenciados ou autorizados",
  connectionStatus: "Manual"
};

export const videoRenderJobs: VideoRenderJob[] = [
  {
    id: "render-001",
    videoProjectId: "video-001",
    provider: "Manual export only",
    status: "Rascunho",
    requestPayload: {
      topic: "Pilates para dor nas costas com avaliação responsável",
      language: "pt-BR",
      video_script: "Cena 1: estúdio. Cena 2: dúvida comum. Cena 3: avaliação. Cena 4: CTA.",
      video_aspect: "9:16",
      subtitle_enabled: true,
      output_format: "mp4"
    },
    createdAt: "2026-06-09"
  }
];

export const videoSalesScripts = [
  {
    title: "Pitch Reels IA Starter",
    content:
      "Oi, tudo bem? Vi que sua empresa pode aproveitar melhor vídeos curtos para explicar serviços e chamar clientes para o WhatsApp. Eu monto ideias, roteiros, legendas e cenas para Reels por R$497, com entrega em até 72h. Quer que eu te mande uma ideia de vídeo para o seu perfil?"
  },
  {
    title: "Pitch Pacote Vídeos IA Local",
    content:
      "Eu posso montar uma sequência de vídeos curtos para sua empresa postar com mais clareza e consistência. O pacote inclui roteiros, legendas, chamadas para WhatsApp, listas de cenas e calendário de publicação. O valor é R$1.497 e entrego em até 7 dias."
  },
  {
    title: "Upsell após análise de concorrentes",
    content:
      "Com base na análise dos concorrentes, uma oportunidade clara é usar vídeos curtos para explicar melhor seus serviços e gerar mais confiança. Posso transformar essas oportunidades em roteiros de Reels prontos para usar."
  },
  {
    title: "Upsell após CRM + IA",
    content:
      "As dúvidas que aparecem no atendimento podem virar vídeos curtos. Assim você responde perguntas repetidas uma vez e reaproveita esse conteúdo no Instagram, WhatsApp e Google."
  },
  {
    title: "Explicar vídeo IA",
    content:
      "O Gerador de Vídeos IA ajuda a criar ideias, roteiros, legendas, narração e cenas para vídeos curtos. Se houver integração com uma ferramenta de vídeo, também pode enviar o briefing para renderização. Mesmo assim, tudo deve ser revisado antes de publicar."
  },
  {
    title: "Objeção: não quero aparecer em vídeo",
    content:
      "Sem problema. Podemos criar vídeos com texto na tela, imagens do local, bastidores, fotos dos serviços, narração e cenas simples. Você não precisa necessariamente aparecer."
  },
  {
    title: "Objeção: não tenho material",
    content:
      "Podemos começar com roteiros e uma lista simples do que gravar com o celular. Também é possível usar materiais próprios, imagens autorizadas ou assets licenciados."
  },
  {
    title: "Objeção: vídeo dá trabalho",
    content:
      "Justamente por isso eu entrego o roteiro, as cenas, a legenda e a chamada. A ideia é reduzir o esforço e deixar claro o que gravar ou gerar."
  },
  {
    title: "Aprovação de vídeo",
    content:
      "Antes de publicar, recomendo revisar informações, promessas, imagens, músicas, preços, horários e chamadas para garantir que tudo esteja correto e autorizado."
  },
  {
    title: "Manutenção com vídeos",
    content:
      "Além da manutenção de Instagram, Google, WhatsApp e CRM, posso incluir roteiros de vídeos curtos todos os meses para manter o perfil mais ativo e responder dúvidas frequentes dos clientes."
  }
];

export const videoSearchPrompts = [
  "[NICHO] reels [CIDADE]",
  "[NICHO] Instagram vídeos [CIDADE]",
  "[NICHO] antes e depois [CIDADE]",
  "[NICHO] dicas [CIDADE]",
  "site:instagram.com/reel [NICHO] [CIDADE]"
];

export const videoNextBestActions = [
  "Transforme dúvidas frequentes em vídeos curtos.",
  "Gere ideias de vídeos com base nas oportunidades encontradas.",
  "Ofereça 3 roteiros de Reels IA como add-on.",
  "Crie calendário de vídeos de 30 dias.",
  "Ofereça Reels IA Starter para clientes que precisam postar mais."
];

export const adminNavItems = [
  { href: "/dashboard", label: "Painel", icon: Compass },
  { href: "/dashboard/clientes", label: "Clientes", icon: Users },
  { href: "/dashboard/leads", label: "Leads", icon: Target },
  { href: "/dashboard/crm", label: "CRM", icon: ClipboardList },
  { href: "/dashboard/client-finder", label: "Client Finder", icon: Search },
  { href: "/dashboard/concorrentes", label: "Concorrentes", icon: Radar },
  { href: "/dashboard/ia-recepcionista", label: "IA Recepcionista", icon: Bot },
  { href: "/dashboard/videos", label: "Vídeos IA", icon: Video },
  { href: "/dashboard/gerador", label: "Gerador IA", icon: Sparkles }
];
