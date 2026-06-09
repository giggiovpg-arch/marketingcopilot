import { Download, ExternalLink, Film, Send } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { VideoProject } from "@/lib/types";

export function VideoProjectCard({ project }: { project: VideoProject }) {
  const canDownload = Boolean(project.videoUrl);

  return (
    <Card className="p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <Badge variant={project.status === "Pronto" ? "green" : "violet"}>{project.status}</Badge>
          <h2 className="mt-3 text-xl font-semibold text-white">{project.clientName}</h2>
          <p className="mt-1 text-sm text-slate-400">
            {project.videoType} · {project.channel} · {project.format} · {project.duration}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm">
            <Film className="h-4 w-4" />
            Abrir briefing
          </Button>
          <Button variant="outline" size="sm" disabled={project.provider === "Manual export only"}>
            <Send className="h-4 w-4" />
            Enviar para geração
          </Button>
          <Button variant="ghost" size="sm" disabled={!canDownload}>
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm font-semibold text-white">Hook</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">{project.hook}</p>
        </div>
        <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm font-semibold text-white">Status de renderização</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Provider: {project.provider}. {project.videoUrl ? "Arquivo final disponível." : "Sem URL real de vídeo disponível."}
          </p>
          {project.videoUrl ? (
            <a href={project.videoUrl} className="mt-3 inline-flex items-center gap-2 text-sm text-primary">
              Abrir vídeo
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
