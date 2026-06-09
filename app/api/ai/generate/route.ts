import { NextResponse } from "next/server";

import {
  generate30DayGrowthPlan,
  generateCaption,
  generateClientPitch,
  generateCompetitorAnalysis,
  generateInstagramBio,
  generateOfferPositioning,
  generatePostIdeas,
  generateReceptionistFAQ,
  generateVideoBrief,
  generateVideoIdeas,
  generateVideoScript,
  generateVideoShotList,
  generateVideoVoiceover,
  generateWhatsAppGreeting,
  type AIInput
} from "@/lib/ai/service";

const generators = {
  instagramBio: generateInstagramBio,
  postIdeas: generatePostIdeas,
  caption: generateCaption,
  whatsAppGreeting: generateWhatsAppGreeting,
  competitorAnalysis: generateCompetitorAnalysis,
  offerPositioning: generateOfferPositioning,
  clientPitch: generateClientPitch,
  receptionistFAQ: generateReceptionistFAQ,
  growthPlan: generate30DayGrowthPlan,
  videoIdeas: generateVideoIdeas,
  videoScript: generateVideoScript,
  videoShotList: generateVideoShotList,
  videoVoiceover: generateVideoVoiceover,
  videoBrief: generateVideoBrief
};

export async function POST(request: Request) {
  const body = (await request.json()) as {
    type?: keyof typeof generators;
    input?: AIInput;
  };

  if (!body.type || !generators[body.type]) {
    return NextResponse.json(
      { error: "Tipo de geração inválido." },
      { status: 400 }
    );
  }

  const result = await generators[body.type](body.input ?? {});
  return NextResponse.json(result);
}
