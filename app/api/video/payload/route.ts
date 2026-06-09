import { NextResponse } from "next/server";

import { createProviderPayload, type VideoPayloadMapping } from "@/lib/video/payload";
import { videoProjects } from "@/lib/mock-data";
import type { VideoProject } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    project?: VideoProject;
    mapping?: VideoPayloadMapping;
  };

  const project = body.project ?? videoProjects[0];
  return NextResponse.json({
    mode: "preview",
    payload: createProviderPayload(project, body.mapping)
  });
}
