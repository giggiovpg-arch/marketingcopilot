"use client";

import { useMemo, useState } from "react";
import { PlugZap, Save, TestTube2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { videoGeneratorSettings, videoProjects } from "@/lib/mock-data";

const providers = [
  "MoneyPrinterTurbo self-hosted API",
  "Custom video generation API",
  "Manual export only",
  "Future provider"
];

const defaultMappings = [
  ["script", "video_script"],
  ["format", "video_aspect"],
  ["voice", "voice_name"],
  ["musicStyle", "bgm_type"],
  ["subtitles", "subtitle_enabled"]
];

export function VideoSettingsPanel() {
  const [status, setStatus] = useState(videoGeneratorSettings.connectionStatus);
  const project = videoProjects[0];

  const payload = useMemo(
    () => ({
      topic: `${project.videoType} para ${project.clientName}`,
      language: "pt-BR",
      video_script: project.script,
      video_terms: project.brollSuggestions,
      video_aspect: project.format,
      video_concat_mode: "random",
      video_clip_duration: project.duration,
      voice_name: project.voiceoverStyle,
      voice_rate: "normal",
      bgm_type: project.musicStyle,
      bgm_file: "",
      subtitle_enabled: true,
      font_name: "Inter",
      text_fore_color: "#ffffff",
      text_background_color: "rgba(0,0,0,0.62)",
      output_format: "mp4",
      custom_assets: project.assetChecklist,
      callback_url: ""
    }),
    [project]
  );

  return (
    <Card className="p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="eyebrow">Conector opcional</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Endpoint do Gerador de Vídeo</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
            Para geração automática de vídeo, conecte um backend ou API compatível. Sem integração, o app gera roteiro, legenda, briefing, lista de cenas e instruções para produção manual.
          </p>
        </div>
        <Badge variant={status === "Conectado" ? "green" : "amber"}>{status}</Badge>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <SelectField label="Provider name" name="providerName" options={providers} defaultValue={videoGeneratorSettings.providerName} />
        <Field label="API base URL" name="apiBaseUrl" placeholder="https://seu-backend.com/api" />
        <Field label="API key" name="apiKey" placeholder="••••••••" />
        <Field label="Default language" name="defaultLanguage" placeholder="pt-BR" defaultValue="pt-BR" />
        <SelectField label="Default video format" name="defaultFormat" options={["Vertical 9:16", "Square 1:1", "Horizontal 16:9"]} defaultValue="Vertical 9:16" />
        <Field label="Default voice" name="defaultVoice" placeholder="Texto para TTS externo" defaultValue="Texto para TTS externo" />
        <SelectField label="Default music style" name="defaultMusicStyle" options={["Sem música", "Leve", "Corporativa", "Energética", "Premium"]} defaultValue="Leve" />
        <Field label="Default asset source" name="defaultAssetSource" placeholder="Materiais próprios, licenciados ou autorizados" defaultValue={videoGeneratorSettings.defaultAssetSource} />
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button type="button" variant="secondary" onClick={() => setStatus("Erro")}>
          <TestTube2 className="h-4 w-4" />
          Test connection
        </Button>
        <Button type="button" onClick={() => setStatus("Manual")}>
          <Save className="h-4 w-4" />
          Save settings
        </Button>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
            <PlugZap className="h-5 w-5 text-primary" />
            Mapeamento de campos da API
          </h3>
          <div className="mt-4 grid gap-3">
            {defaultMappings.map(([appField, providerField]) => (
              <div key={appField} className="grid gap-3 rounded-md border border-white/10 bg-white/[0.04] p-3 sm:grid-cols-2">
                <Input defaultValue={appField} aria-label={`Campo do app ${appField}`} />
                <Input defaultValue={providerField} aria-label={`Campo do provider ${providerField}`} />
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-2">
            <Label htmlFor="customMapping">Mapeamento customizado</Label>
            <Textarea id="customMapping" placeholder="Ex.: scenes -> video_terms" />
          </div>
        </div>
        <div className="rounded-md border border-white/10 bg-slate-950/80 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-white">Pré-visualizar JSON</p>
            <Badge variant="slate">MoneyPrinterTurbo-like</Badge>
          </div>
          <pre className="mt-4 max-h-[480px] overflow-auto whitespace-pre-wrap text-xs leading-5 text-slate-300">
            {JSON.stringify(payload, null, 2)}
          </pre>
          <p className="mt-4 text-xs leading-5 text-slate-400">
            Campos específicos do provider não são obrigatórios no app. Use o mapeamento para adaptar o payload ao backend escolhido.
          </p>
        </div>
      </div>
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
