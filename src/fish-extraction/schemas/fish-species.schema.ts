// src/fish-extraction/schemas/fish-species.schema.ts
import { z } from 'zod';

export const FishSpeciesSchema = z.object({
  commonName: z.string().min(1),
  scientificName: z.string().nullable(),
  category: z.enum([
    'tetra',
    'livebearer',
    'catfish',
    'gourami',
    'barb',
    'danio',
    'loach',
    'cichlid',
    'goldfish',
    'other',
  ]),
  careLevel: z.enum(['very_easy', 'easy', 'moderate']).nullable(),
  temperament: z.enum(['peaceful', 'semi_aggressive', 'aggressive']).nullable(),
  socialBehavior: z.enum(['solo', 'pair', 'group', 'school']).nullable(),
  minGroupSize: z.number().int().nullable(),
  minTankLiters: z.number().nullable(),
  temperatureCMin: z.number().nullable(),
  temperatureCMax: z.number().nullable(),
  phMin: z.number().nullable(),
  phMax: z.number().nullable(),
  maxSizeCm: z.number().nullable(),
  tankZone: z.enum(['top', 'mid', 'bottom', 'all']).nullable(),
  plantedTankFriendly: z.boolean().nullable(),
  beginnerFriendly: z.boolean(),
  notes: z.string().max(300).nullable(),
  sourceUrl: z.string().url(),
});

export type FishSpecies = z.infer<typeof FishSpeciesSchema>;