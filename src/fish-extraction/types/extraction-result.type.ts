export type ExtractionResult = {
  species: FishSpeciesData[];
  sourceUrl: string;
  extractedAt: Date;
};

export type FishSpeciesData = {
  name: string;
  scientificName?: string;
  description?: string;
  habitat?: string;
  characteristics?: string[];
};
