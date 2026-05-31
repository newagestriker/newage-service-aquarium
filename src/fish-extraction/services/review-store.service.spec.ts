// src/fish-extraction/services/review-store.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { ReviewStoreService } from './review-store.service';
import { FishSpecies } from '../schemas/fish-species.schema';

describe('ReviewStoreService', () => {
  let service: ReviewStoreService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReviewStoreService],
    }).compile();

    service = module.get<ReviewStoreService>(ReviewStoreService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('saveDraft', () => {
    it('should save a draft record', async () => {
      const mockRecord: FishSpecies = {
        commonName: 'Test Fish',
        scientificName: 'Testus fishus',
        category: 'tetra',
        beginnerFriendly: true,
        notes: 'Test notes',
        sourceUrl: 'https://example.com',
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

      const result = await service.saveDraft(mockRecord);

      expect(result).toEqual({
        reviewStatus: 'draft',
        saved: true,
        record: mockRecord,
      });
    });

    it('should handle different fish species data', async () => {
      const mockRecord: FishSpecies = {
        commonName: 'Another Fish',
        scientificName: null,
        category: 'cichlid',
        beginnerFriendly: false,
        notes: null,
        sourceUrl: 'https://another-example.com',
        careLevel: 'moderate',
        temperament: 'aggressive',
        socialBehavior: 'pair',
        minGroupSize: 2,
        minTankLiters: 100,
        temperatureCMin: 24,
        temperatureCMax: 28,
        phMin: 7.0,
        phMax: 8.0,
        maxSizeCm: 15,
        tankZone: 'mid',
        plantedTankFriendly: false,
      };

      const result = await service.saveDraft(mockRecord);

      expect(result.reviewStatus).toBe('draft');
      expect(result.saved).toBe(true);
      expect(result.record).toBe(mockRecord);
    });
  });
});