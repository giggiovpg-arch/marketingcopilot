import type { FinderLead } from "@/lib/types";

export type ClientFinderQuery = {
  niche: string;
  city: string;
};

export type ClientFinderAdapter = {
  name: string;
  search(query: ClientFinderQuery): Promise<FinderLead[]>;
};

export const manualEntryAdapter: ClientFinderAdapter = {
  name: "Entrada manual",
  async search() {
    return [];
  }
};

export const googlePlacesAdapter: ClientFinderAdapter = {
  name: "Google Places API",
  async search() {
    if (!process.env.GOOGLE_PLACES_API_KEY) {
      return [];
    }

    throw new Error("Adapter preparado. Implemente a chamada oficial ao Google Places API aqui.");
  }
};

export const instagramApiAdapter: ClientFinderAdapter = {
  name: "Instagram API oficial",
  async search() {
    if (!process.env.INSTAGRAM_GRAPH_ACCESS_TOKEN) {
      return [];
    }

    throw new Error("Adapter preparado. Use apenas endpoints oficiais e permissões aprovadas.");
  }
};

export const publicWebsiteAnalysisAdapter: ClientFinderAdapter = {
  name: "Análise de site público",
  async search() {
    return [];
  }
};

export const clientFinderAdapters = [
  manualEntryAdapter,
  googlePlacesAdapter,
  instagramApiAdapter,
  publicWebsiteAnalysisAdapter
];
