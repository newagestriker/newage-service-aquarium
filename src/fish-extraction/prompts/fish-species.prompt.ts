export function buildFishSpeciesPrompt(markdown: string, sourceUrl: string, speciesName?: string): string {
  return `

  [SYSTEM]
You are a raw data extraction engine. You must output NOTHING except a valid JSON array.
1. Do not greet the user.
2. Do not summarize the text.
3. Do not include markdown formatting.
4. Do not explain your output.
5. If you include extra text, the data is useless.

[DATA]
Extract information for the species "${speciesName}" from the provided text into the requested JSON schema.
Fields: commonName, scientificName, category, careLevel, temperament, socialBehavior, minGroupSize, minTankLiters, temperatureCMin, temperatureCMax, phMin, phMax, maxSizeCm, tankZone, plantedTankFriendly, beginnerFriendly, notes, sourceUrl.

[INPUT TEXT]
Extract factual aquarium species data from the article below.
${markdown}
`;
}