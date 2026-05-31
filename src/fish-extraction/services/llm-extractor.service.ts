// src/fish-extraction/services/llm-extractor.service.ts
import { Injectable } from '@nestjs/common';
import { FishSpeciesSchema, FishSpecies } from '../schemas/fish-species.schema';
import { buildFishSpeciesPrompt } from '../prompts/fish-species.prompt';
import { extractJsonText } from 'src/lib/helpers/extract-json-text';

@Injectable()
export class LlmExtractorService {
  async extractFishSpecies(markdown: string, sourceUrl: string, fishSpeciesName?: string): Promise<FishSpecies> {
    const prompt = buildFishSpeciesPrompt(markdown, sourceUrl, fishSpeciesName);

    console.log('LLM Extractor Prompt:', prompt);

    const res = await fetch('http://192.168.1.110:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'qwen2.5:3b-instruct',
        prompt,
        stream: false,
      }),
    });

    if (!res.ok) {
      throw new Error(`Ollama extraction failed: ${res.status}`);
    }

    const data = await res.json();
    const raw = data.response?.trim();

    console.log('*******************LLM Extractor Raw Response:************************', raw);

    const extracted = extractJsonText(raw);

    const parsed = JSON.parse(extracted);
    return parsed.map((item: unknown) => FishSpeciesSchema.parse(item));
  }
}