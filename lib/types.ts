import type { LucideIcon } from "lucide-react";

export type ClientStatus = "Novo" | "Em andamento" | "Revisão" | "Entregue" | "Cancelado";

export type LeadStatus =
  | "Novo"
  | "Contatado"
  | "Reunião"
  | "Proposta enviada"
  | "Fechado"
  | "Perdido";

export type LeadSource = "Instagram" | "Google" | "Indicação" | "Anúncio" | "Manual";

export type ServicePackage = {
  id: string;
  name: string;
  price: number;
  delivery: string;
  bestFor: string;
  included: string[];
  badge?: string;
  featured?: boolean;
  video?: {
    includesAI?: string;
    scripts?: string;
    automaticGeneration?: string;
    humanReview?: string;
  };
};

export type AITool = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Client = {
  id: string;
  businessName: string;
  niche: string;
  city: string;
  instagramUrl: string;
  whatsapp: string;
  googleBusinessUrl: string;
  packagePurchased: string;
  status: ClientStatus;
  notes: string;
  uploadedFiles: string[];
  checklist: string[];
};

export type Lead = {
  id: string;
  leadName: string;
  businessName: string;
  phone: string;
  email: string;
  source: LeadSource;
  status: LeadStatus;
  estimatedValue: number;
  followUpDate: string;
  notes: string;
  aiSuggestedNextAction: string;
  hasVideoOpportunity?: boolean;
  videoPackageSuggested?: string;
  videoIdeasGenerated?: number;
  videoProjectsCount?: number;
  lastVideoProjectDate?: string;
  videoMaintenanceOpportunity?: boolean;
};

export type FinderLead = {
  id: string;
  niche: string;
  city: string;
  businessName: string;
  instagramUrl: string;
  googleProfileUrl: string;
  whatsapp: string;
  website: string;
  leadScore: number;
  weaknessDetected: string;
  suggestedPitch: string;
  videoSignals?: string[];
  suggestedVideoPackages?: string[];
  videoOpportunityExplanation?: string;
};

export type CompetitorVideoAnalysis = {
  usesReels: boolean;
  videoFrequency: string;
  videoTypes: string[];
  hookQuality: string;
  captionClarity: string;
  whatsAppCalls: string;
  socialProofUse: string;
  behindTheScenesUse: string;
  educationalVideoUse: string;
  opportunitiesForClient: string[];
  scores: {
    frequency: number;
    clarity: number;
    hooks: number;
    cta: number;
    socialProof: number;
    differentiation: number;
  };
  videoOpportunities: string[];
  gapBasedScripts: string[];
  sevenDayPlan: string[];
  suggestedVideoPackage: string;
};

export type CompetitorAnalysis = {
  id: string;
  competitorUrl: string;
  businessName: string;
  instagramBioQuality: string;
  offerClarity: string;
  whatsappCta: string;
  googlePresence: string;
  contentConsistency: string;
  reviewCountPlaceholder: string;
  postingIdeas: string[];
  weaknesses: string[];
  opportunities: string[];
  suggestedPositioning: string;
  videoAnalysis?: CompetitorVideoAnalysis;
};

export type ReceptionistConfig = {
  id: string;
  businessName: string;
  services: string[];
  openingHours: string;
  location: string;
  prices: string;
  faqs: string[];
  toneOfVoice: string;
  whatsappGreeting: string;
  qualificationQuestions: string[];
  bookingLink: string;
  humanHandoffMessage: string;
};

export type GeneratedAsset = {
  id: string;
  title: string;
  type: string;
  content: string;
};

export type VideoProjectStatus =
  | "Rascunho"
  | "Enviado"
  | "Gerando roteiro"
  | "Buscando assets"
  | "Gerando narração"
  | "Gerando legendas"
  | "Renderizando"
  | "Pronto"
  | "Erro";

export type VideoProject = {
  id: string;
  leadId?: string;
  clientName: string;
  niche: string;
  city: string;
  packageName: string;
  objective: string;
  videoType: string;
  channel: string;
  format: string;
  duration: string;
  tone: string;
  voiceoverStyle: string;
  subtitleStyle: string;
  musicStyle: string;
  mainProblem: string;
  solution: string;
  businessDifferential: string;
  proofPoint: string;
  callToAction: string;
  restrictions: string;
  forbiddenWords: string;
  requiredInfo: string;
  hook: string;
  script: string;
  scenes: string[];
  voiceoverText: string;
  onScreenText: string[];
  subtitles: string[];
  brollSuggestions: string[];
  assetChecklist: string[];
  caption: string;
  hashtags: string[];
  complianceNotes: string[];
  approvalChecklist: string[];
  status: VideoProjectStatus;
  provider: string;
  renderJobId?: string;
  videoUrl?: string;
  createdAt: string;
  updatedAt: string;
};

export type VideoGeneratorSettings = {
  id: string;
  providerName:
    | "MoneyPrinterTurbo self-hosted API"
    | "Custom video generation API"
    | "Manual export only"
    | "Future provider";
  apiBaseUrl: string;
  apiKey: string;
  defaultLanguage: string;
  defaultFormat: string;
  defaultVoice: string;
  defaultMusicStyle: string;
  defaultAssetSource: string;
  connectionStatus: "Não configurado" | "Conectado" | "Erro" | "Manual";
};

export type VideoRenderJob = {
  id: string;
  videoProjectId: string;
  provider: string;
  status: VideoProjectStatus;
  requestPayload: Record<string, unknown>;
  responsePayload?: Record<string, unknown>;
  videoUrl?: string;
  errorMessage?: string;
  createdAt: string;
  completedAt?: string;
};
