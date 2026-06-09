"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Copy,
  Download,
  FileJson,
  Loader2,
  Save,
  Send,
  Sparkles
} from "lucide-react";
import { z } from "zod";

import { AIOutputCard } from "@/components/ai-output-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  musicStyles,
  servicePackages,
  videoChannels,
  videoCtaOptions,
  videoDisclaimer,
  videoDurations,
  videoFormats,
  videoObjectives,
  videoProjects,
  videoTones,
  videoTypes,
  voiceoverStyles
} from "@/lib/mock-data";
import type { GeneratedAsset, VideoProject } from "@/lib/types";

const videoSchema = z.object({
  clientName: z.string().min(2, "Informe o nome do cliente."),
  niche: z.string().min(2, "Informe o nicho."),
  city: z.string().min(2, "Informe cidade ou bairro."),
  mainService: z.string().min(2, "Informe o serviço principal."),
  audience: z.string().min(2, "Informe o público-alvo."),
  mainProblem: z.string().min(3, "Descreva o problema do cliente final."),
  solution: z.string().min(3, "Descreva a solução oferecida."),
  businessDifferential: z.string().min(3, "Informe um diferencial real do negócio."),
  callToAction: z.string().min(2, "Escolha uma chamada para ação.")
});

export function VideoWorkflow() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [project, setProject] = useState<VideoProject>(videoProjects[0]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData) as Record<string, string>;
    const parsed = videoSchema.safeParse(values);

    if (!parsed.success) {
      setMessage(parsed.error.errors[0]?.message ?? "Revise os campos obrigatórios.");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 700));

    const nextProject = buildVideoProject(values);
    setProject(nextProject);
    setLoading(false);
  }

  const generatedAssets: GeneratedAsset[] = [
    {
      id: "video-script",
      title: "Roteiro cena a cena",
      type: "video-script",
      content: project.script
    },
    {
      id: "video-caption",
      title: "Legenda para postagem",
      type: "video-caption",
      content: project.caption
    },
    {
      id: "video-voiceover",
      title: "Texto de narração",
      type: "video-voiceover",
      content: project.voiceoverText
    }
  ];

  return (
    <div className="grid gap-6">
      <Card className="border-amber/30 bg-amber/10 p-4">
        <p className="text-sm leading-6 text-amber-100">{videoDisclaimer}</p>
      </Card>

      <form onSubmit={handleSubmit} className="grid gap-5">
        <WorkflowStep number="1" title="Cliente e nicho">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Nome do cliente" name="clientName" placeholder="Ex.: Studio Bela Pele" defaultValue="Prado Pilates" />
            <Field label="Nicho" name="niche" placeholder="Ex.: estética, pet, academia" defaultValue="Pilates" />
            <Field label="Cidade/bairro" name="city" placeholder="Ex.: Batel, Curitiba" defaultValue="Brasília, DF" />
            <Field label="Serviço principal" name="mainService" placeholder="Ex.: avaliação inicial" defaultValue="Aulas de pilates" />
            <Field label="Público-alvo" name="audience" placeholder="Ex.: mulheres de 25 a 45 anos" defaultValue="Pessoas com dor e dúvida sobre primeira aula" />
            <SelectField label="Objetivo do vídeo" name="objective" options={videoObjectives} defaultValue="Responder dúvida comum" />
            <SelectField label="Pacote relacionado" name="packageName" options={servicePackages.map((item) => item.name)} defaultValue="Sistema de Conteúdo com Vídeos IA" />
            <SelectField label="Canal de publicação" name="channel" options={videoChannels} defaultValue="Instagram Reels" />
          </div>
        </WorkflowStep>

        <WorkflowStep number="2" title="Tipo de vídeo">
          <SelectField label="Tipo de vídeo" name="videoType" options={videoTypes} defaultValue="Vídeo educativo" />
        </WorkflowStep>

        <WorkflowStep number="3" title="Formato">
          <div className="grid gap-4 md:grid-cols-3">
            <SelectField label="Formato" name="format" options={videoFormats} defaultValue="Vertical 9:16" />
            <SelectField label="Duração" name="duration" options={videoDurations} defaultValue="30 segundos" />
            <Field label="Idioma" name="language" placeholder="pt-BR" defaultValue="pt-BR" />
            <SelectField label="Tom" name="tone" options={videoTones} defaultValue="Educativo" />
            <SelectField label="Narração" name="voiceoverStyle" options={voiceoverStyles} defaultValue="Texto para TTS externo" />
            <Field label="Estilo de legenda" name="subtitleStyle" placeholder="Legenda clara com alto contraste" defaultValue="Legenda clara com alto contraste" />
            <SelectField label="Música" name="musicStyle" options={musicStyles} defaultValue="Leve" />
          </div>
        </WorkflowStep>

        <WorkflowStep number="4" title="Mensagem principal">
          <div className="grid gap-4 md:grid-cols-2">
            <Area label="Problema do cliente final" name="mainProblem" placeholder="Qual dúvida, dor ou objeção o vídeo precisa resolver?" defaultValue="A pessoa não sabe se pilates é indicado para dor nas costas." />
            <Area label="Solução oferecida" name="solution" placeholder="Explique sem prometer resultado garantido." defaultValue="Explicar quando buscar avaliação e como funciona a primeira conversa." />
            <Area label="Diferencial do negócio" name="businessDifferential" placeholder="Diferencial real e comprovável." defaultValue="Atendimento individualizado e acompanhamento próximo." />
            <Area label="Prova de confiança" name="proofPoint" placeholder="Equipe, anos de experiência, avaliações reais, estrutura." defaultValue="Equipe especializada e rotina de avaliação antes das aulas." />
            <SelectField label="Chamada para ação" name="callToAction" options={videoCtaOptions} defaultValue="Chame no WhatsApp" />
            <Area label="Restrições legais" name="restrictions" placeholder="Ex.: não prometer cura, resultado estético ou ganho financeiro." defaultValue="Não prometer cura, melhora garantida ou resultado médico." />
            <Area label="Palavras proibidas" name="forbiddenWords" placeholder="Ex.: garantido, cura, melhor do Brasil" defaultValue="cura, garantia, resultado definitivo" />
            <Area label="Informações obrigatórias" name="requiredInfo" placeholder="Ex.: preço confirmado, endereço, horário, autorização de imagem" defaultValue="Endereço, horários disponíveis e link do WhatsApp." />
          </div>
        </WorkflowStep>

        {message ? <p className="text-sm text-rose-200">{message}</p> : null}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" variant="whatsapp" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Criar vídeo
          </Button>
          <Button type="submit" variant="secondary" disabled={loading}>
            Gerar roteiro
          </Button>
        </div>
      </form>

      <WorkflowStep number="5" title="Gerar roteiro">
        <div className="grid gap-4 md:grid-cols-3">
          {generatedAssets.map((asset) => (
            <AIOutputCard key={asset.id} asset={asset} />
          ))}
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <OutputBlock title="Hook" items={[project.hook]} />
          <OutputBlock title="Texto na tela" items={project.onScreenText} />
          <OutputBlock title="Legendas/subtítulos" items={project.subtitles} />
          <OutputBlock title="B-roll sugerido" items={project.brollSuggestions} />
          <OutputBlock title="Assets do cliente" items={project.assetChecklist} />
          <OutputBlock title="Notas de compliance" items={project.complianceNotes} />
          <OutputBlock title="Hashtags" items={project.hashtags} />
          <OutputBlock title="CTA WhatsApp" items={[project.callToAction]} />
        </div>
      </WorkflowStep>

      <WorkflowStep number="6" title="Revisar e aprovar">
        <div className="grid gap-3 md:grid-cols-2">
          {project.approvalChecklist.map((item) => (
            <label
              key={item}
              className="flex items-start gap-3 rounded-md border border-white/10 bg-white/[0.04] p-3 text-sm text-slate-200"
            >
              <input type="checkbox" className="mt-1 h-4 w-4 accent-primary" />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </WorkflowStep>

      <WorkflowStep number="7" title="Exportar">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Copiar roteiro", Copy],
              ["Copiar legenda", Copy],
              ["Copiar narração", Copy],
              ["Copiar lista de cenas", Copy],
              ["Exportar briefing JSON", FileJson],
              ["Salvar no CRM do cliente", Save],
              ["Adicionar à proposta", CheckCircle2],
              ["Enviar para fila de renderização", Send]
            ].map(([label, Icon]) => (
              <Button
                key={String(label)}
                type="button"
                variant={label === "Enviar para fila de renderização" ? "outline" : "secondary"}
                disabled={label === "Enviar para fila de renderização" && project.provider === "Manual export only"}
              >
                <Icon className="h-4 w-4" />
                {label as string}
              </Button>
            ))}
            <Button type="button" variant="ghost" disabled={!project.videoUrl}>
              <Download className="h-4 w-4" />
              Baixar vídeo final
            </Button>
          </div>
          <div className="rounded-md border border-white/10 bg-slate-950/80 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-white">Briefing JSON exportável</p>
              <Badge variant={project.provider === "Manual export only" ? "amber" : "green"}>
                {project.status}
              </Badge>
            </div>
            <pre className="mt-4 max-h-96 overflow-auto whitespace-pre-wrap text-xs leading-5 text-slate-300">
              {JSON.stringify(createVideoBrief(project), null, 2)}
            </pre>
          </div>
        </div>
        {project.provider === "Manual export only" ? (
          <p className="mt-4 rounded-md border border-amber/30 bg-amber/10 p-4 text-sm leading-6 text-amber-100">
            Sem integração de vídeo conectada. Você ainda pode usar o roteiro, legenda, narração e briefing para produzir o vídeo manualmente ou em outra ferramenta.
          </p>
        ) : null}
      </WorkflowStep>
    </div>
  );
}

function WorkflowStep({
  number,
  title,
  children
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-black text-white">
          {number}
        </span>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
      {children}
    </Card>
  );
}

function Field({
  label,
  name,
  placeholder,
  defaultValue
}: {
  label: string;
  name: string;
  placeholder: string;
  defaultValue?: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} placeholder={placeholder} defaultValue={defaultValue} />
    </div>
  );
}

function Area({
  label,
  name,
  placeholder,
  defaultValue
}: {
  label: string;
  name: string;
  placeholder: string;
  defaultValue?: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Textarea id={name} name={name} placeholder={placeholder} defaultValue={defaultValue} />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  defaultValue
}: {
  label: string;
  name: string;
  options: string[];
  defaultValue?: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Select id={name} name={name} defaultValue={defaultValue ?? options[0]}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </Select>
    </div>
  );
}

function OutputBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-300">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function buildVideoProject(values: Record<string, string>): VideoProject {
  const client = values.clientName;
  const service = values.mainService;
  const cta = values.callToAction;
  const restriction = values.restrictions || "Revisar promessas, direitos de imagem e materiais usados.";

  return {
    id: `video-${Date.now()}`,
    leadId: "",
    clientName: client,
    niche: values.niche,
    city: values.city,
    packageName: values.packageName,
    objective: values.objective,
    videoType: values.videoType,
    channel: values.channel,
    format: values.format,
    duration: values.duration,
    tone: values.tone,
    voiceoverStyle: values.voiceoverStyle,
    subtitleStyle: values.subtitleStyle,
    musicStyle: values.musicStyle,
    mainProblem: values.mainProblem,
    solution: values.solution,
    businessDifferential: values.businessDifferential,
    proofPoint: values.proofPoint,
    callToAction: cta,
    restrictions: restriction,
    forbiddenWords: values.forbiddenWords,
    requiredInfo: values.requiredInfo,
    hook: `${values.mainProblem.split(".")[0]}? Veja como o ${client} orienta isso de forma simples.`,
    script: [
      `Cena 1: abrir com a dúvida: "${values.mainProblem}"`,
      `Cena 2: mostrar bastidor ou asset autorizado do ${client}.`,
      `Cena 3: explicar a solução: ${values.solution}`,
      `Cena 4: reforçar diferencial: ${values.businessDifferential}`,
      `Cena 5: fechar com CTA: ${cta}.`
    ].join("\n"),
    scenes: [
      "Fachada, ambiente ou produto com autorização",
      "Close de detalhe do serviço",
      "Texto na tela com dúvida principal",
      "Cena final com WhatsApp ou próximo passo"
    ],
    voiceoverText: `Se você procura ${service}, talvez a dúvida seja: ${values.mainProblem} No ${client}, o primeiro passo é entender seu caso e explicar o melhor caminho sem promessa exagerada. ${cta}.`,
    onScreenText: [
      values.mainProblem,
      values.solution,
      values.businessDifferential,
      cta
    ],
    subtitles: [
      `Você tem dúvida sobre ${service}?`,
      values.solution,
      `No ${client}, o atendimento é claro e responsável.`,
      cta
    ],
    brollSuggestions: [
      "Vídeo curto do local",
      "Foto própria ou autorizada do serviço",
      "Bastidor da equipe",
      "Tela final com logo e WhatsApp"
    ],
    assetChecklist: [
      "Logo do cliente",
      "Fotos e vídeos próprios",
      "Música licenciada ou autorizada",
      "Depoimentos reais com consentimento"
    ],
    caption: `${values.mainProblem} O ${client} explica o próximo passo com clareza. ${cta} para receber orientação.`,
    hashtags: ["#reelsbrasil", "#negociolocal", "#whatsapp", `#${values.niche.replace(/\s+/g, "").toLowerCase()}`],
    complianceNotes: [
      restriction,
      "Não usar música, imagem, logo, voz ou depoimento sem autorização.",
      "Não prometer viralização, alcance, vendas ou leads garantidos.",
      "Revisar informações com o cliente antes da publicação."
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
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

export function createVideoBrief(project: VideoProject) {
  return {
    id: project.id,
    topic: `${project.videoType} para ${project.clientName}`,
    language: "pt-BR",
    channel: project.channel,
    format: project.format,
    duration: project.duration,
    hook: project.hook,
    script: project.script,
    scenes: project.scenes,
    voiceoverText: project.voiceoverText,
    subtitles: project.subtitles,
    onScreenText: project.onScreenText,
    brollSuggestions: project.brollSuggestions,
    assetChecklist: project.assetChecklist,
    caption: project.caption,
    hashtags: project.hashtags,
    complianceNotes: project.complianceNotes,
    approvalChecklist: project.approvalChecklist,
    render: {
      provider: project.provider,
      status: project.status,
      videoUrl: project.videoUrl ?? null
    }
  };
}
