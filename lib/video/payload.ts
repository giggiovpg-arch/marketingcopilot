import type { VideoProject } from "@/lib/types";

export type VideoPayloadMapping = Record<string, string>;

const defaultMapping: VideoPayloadMapping = {
  topic: "topic",
  language: "language",
  script: "video_script",
  brollSuggestions: "video_terms",
  format: "video_aspect",
  duration: "video_clip_duration",
  voiceoverStyle: "voice_name",
  musicStyle: "bgm_type",
  subtitles: "subtitle_enabled"
};

export function createProviderPayload(
  project: VideoProject,
  mapping: VideoPayloadMapping = defaultMapping
) {
  const appPayload: Record<string, unknown> = {
    topic: `${project.videoType} para ${project.clientName}`,
    language: "pt-BR",
    script: project.script,
    brollSuggestions: project.brollSuggestions,
    format: normalizeAspect(project.format),
    video_concat_mode: "random",
    duration: project.duration,
    voiceoverStyle: project.voiceoverStyle,
    voice_rate: "normal",
    musicStyle: project.musicStyle,
    bgm_file: "",
    subtitles: project.subtitles.length > 0,
    font_name: "Inter",
    text_fore_color: "#ffffff",
    text_background_color: "rgba(0,0,0,0.62)",
    output_format: "mp4",
    custom_assets: project.assetChecklist,
    callback_url: ""
  };

  return Object.entries(appPayload).reduce<Record<string, unknown>>((payload, [key, value]) => {
    payload[mapping[key] ?? key] = value;
    return payload;
  }, {});
}

function normalizeAspect(format: string) {
  if (format.includes("9:16")) return "9:16";
  if (format.includes("1:1")) return "1:1";
  if (format.includes("16:9")) return "16:9";
  return format;
}
