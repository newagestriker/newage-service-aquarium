// src/fish-extraction/services/llm-extractor.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { LlmExtractorService } from './llm-extractor.service';
import { FishSpecies } from '../schemas/fish-species.schema';

describe('LlmExtractorService', () => {
  let service: LlmExtractorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LlmExtractorService],
    }).compile();

    service = module.get<LlmExtractorService>(LlmExtractorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('extractFishSpecies', () => {
    const mockFetch = global.fetch;

    beforeEach(() => {
      global.fetch = jest.fn();
    });

    afterEach(() => {
      global.fetch = mockFetch;
    });

    it('should extract fish species data successfully', async () => {
      const mockFishData: FishSpecies = {
        commonName: 'Neon Tetra',
        scientificName: 'Paracheirodon innesi',
        category: 'tetra',
        beginnerFriendly: true,
        notes: 'Peaceful schooling fish',
        sourceUrl: 'https://example.com',
        careLevel: 'easy',
        temperament: 'peaceful',
        socialBehavior: 'school',
        minGroupSize: 6,
        minTankLiters: 20,
        temperatureCMin: 22,
        temperatureCMax: 26,
        phMin: 6.0,
        phMax: 7.0,
        maxSizeCm: 4,
        tankZone: 'mid',
        plantedTankFriendly: true,
      };

      const mockResponse = {
        ok: true,
        status: 200,
        json: jest.fn().mockResolvedValue({
          response: JSON.stringify(mockFishData),
        }),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      const result = await service.extractFishSpecies('# Neon Tetra\nPeaceful fish...', 'https://example.com');

      expect(result).toEqual(mockFishData);
      expect(global.fetch).toHaveBeenCalledWith('http://192.168.1.110:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: expect.stringContaining('"model":"qwen2.5:3b-instruct"'),
      });
    });

    it('should throw error on HTTP failure', async () => {
      const mockResponse = {
        ok: false,
        status: 500,
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      await expect(
        service.extractFishSpecies('test markdown', 'https://example.com')
      ).rejects.toThrow('Ollama extraction failed: 500');
    });

    it('should parse JSON response from LLM', async () => {
      const rawJson = {
        commonName: 'Test Fish',
        scientificName: null,
        category: 'other',
        beginnerFriendly: true,
        notes: 'Test notes',
        sourceUrl: 'https://test.com',
        careLevel: null,
        temperament: null,
        socialBehavior: null,
        minGroupSize: null,
        minTankLiters: null,
        temperatureCMin: null,
        temperatureCMax: null,
        phMin: null,
        phMax: null,
        maxSizeCm: null,
        tankZone: null,
        plantedTankFriendly: null,
      };

      const mockResponse = {
        ok: true,
        status: 200,
        json: jest.fn().mockResolvedValue({
          response: JSON.stringify(rawJson),
        }),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      const result = await service.extractFishSpecies('markdown', 'https://test.com');

      expect(result).toEqual(rawJson);
    });

    it('should include source URL in the request', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        json: jest.fn().mockResolvedValue({
          response: JSON.stringify({
            commonName: 'Test',
            scientificName: null,
            category: 'other',
            beginnerFriendly: true,
            notes: null,
            sourceUrl: 'https://custom-url.com',
            careLevel: null,
            temperament: null,
            socialBehavior: null,
            minGroupSize: null,
            minTankLiters: null,
            temperatureCMin: null,
            temperatureCMax: null,
            phMin: null,
            phMax: null,
            maxSizeCm: null,
            tankZone: null,
            plantedTankFriendly: null,
          }),
        }),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      await service.extractFishSpecies('markdown', 'https://custom-url.com');

      const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
      const body = JSON.parse(fetchCall[1].body);
      expect(body.prompt).toContain('https://custom-url.com');
    });
  });
});