import { z } from 'zod';

export const ExtractUrlDtoSchema = z.object({
  url: z.url(),
});

export type ExtractUrlDto = z.infer<typeof ExtractUrlDtoSchema>;