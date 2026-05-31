// src/fish-extraction/fish-extraction.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { FishExtractionService } from './fish-extraction.service';
import { PageFetcherService } from './services/page-fetcher.service';
import { PageCleanerService } from './services/page-cleaner.service';
import { LlmExtractorService } from './services/llm-extractor.service';
import { ReviewStoreService } from './services/review-store.service';
import { FishSpecies } from './schemas/fish-species.schema';

describe('FishExtractionService', () => {
  let service: FishExtractionService;
  let pageFetcherService: jest.Mocked<PageFetcherService>;
  let pageCleanerService: jest.Mocked<PageCleanerService>;
  let llmExtractorService: jest.Mocked<LlmExtractorService>;
  let reviewStoreService: jest.Mocked<ReviewStoreService>;

  beforeEach(async () => {
    const mockPageFetcherService = {
      fetchHtml: jest.fn(),
    };
    const mockPageCleanerService = {
      cleanToMarkdown: jest.fn(),
    };
    const mockLlmExtractorService = {
      extractFishSpecies: jest.fn(),
    };
    const mockReviewStoreService = {
      saveDraft: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FishExtractionService,
        {
          provide: PageFetcherService,
          useValue: mockPageFetcherService,
        },
        {
          provide: PageCleanerService,
          useValue: mockPageCleanerService,
        },
        {
          provide: LlmExtractorService,
          useValue: mockLlmExtractorService,
        },
        {
          provide: ReviewStoreService,
          useValue: mockReviewStoreService,
        },
      ],
    }).compile();

    service = module.get<FishExtractionService>(FishExtractionService);
    pageFetcherService = module.get(PageFetcherService);
    pageCleanerService = module.get(PageCleanerService);
    llmExtractorService = module.get(LlmExtractorService);
    reviewStoreService = module.get(ReviewStoreService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('extractFromUrl', () => {
    it('should extract fish species from URL successfully', async () => {
      const testUrl = 'https://example.com/fish-species';
      const mockHtml = '<html><body><h1>Neon Tetra</h1><p>Description</p></body></html>';
      const mockMarkdown = '# Neon Tetra\nDescription';
      const mockRecord: FishSpecies = {
        commonName: 'Neon Tetra',
        scientificName: 'Paracheirodon innesi',
        category: 'tetra',
        beginnerFriendly: true,
        notes: 'Peaceful schooling fish',
        sourceUrl: testUrl,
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
      const mockResult = {
        reviewStatus: 'draft',
        saved: true,
        record: mockRecord,
      };

      pageFetcherService.fetchHtml.mockResolvedValue(mockHtml);
      pageCleanerService.cleanToMarkdown.mockReturnValue(mockMarkdown);
      llmExtractorService.extractFishSpecies.mockResolvedValue(mockRecord);
      reviewStoreService.saveDraft.mockResolvedValue(mockResult);

      const result = await service.extractFromUrl(testUrl);

      expect(result).toEqual(mockResult);
      expect(pageFetcherService.fetchHtml).toHaveBeenCalledWith(testUrl);
      expect(pageCleanerService.cleanToMarkdown).toHaveBeenCalledWith(mockHtml, testUrl);
      expect(llmExtractorService.extractFishSpecies).toHaveBeenCalledWith(mockMarkdown, testUrl);
      expect(reviewStoreService.saveDraft).toHaveBeenCalledWith(mockRecord);
    });

    it('should propagate errors from page fetcher', async () => {
      const testUrl = 'https://example.com';
      const error = new Error('Network error');

      pageFetcherService.fetchHtml.mockRejectedValue(error);

      await expect(service.extractFromUrl(testUrl)).rejects.toThrow('Network error');
    });

    it('should propagate errors from LLM extractor', async () => {
      const testUrl = 'https://example.com';
      const mockHtml = '<html></html>';
      const mockMarkdown = 'markdown';
      const error = new Error('LLM extraction failed');

      pageFetcherService.fetchHtml.mockResolvedValue(mockHtml);
      pageCleanerService.cleanToMarkdown.mockReturnValue(mockMarkdown);
      llmExtractorService.extractFishSpecies.mockRejectedValue(error);

      await expect(service.extractFromUrl(testUrl)).rejects.toThrow('LLM extraction failed');
    });

    it('should handle different URLs', async () => {
      const testUrl = 'https://fish-database.com/species/123';
      const mockHtml = '<html></html>';
      const mockMarkdown = 'content';
      const mockRecord: FishSpecies = {
        commonName: 'Test Fish',
        scientificName: null,
        category: 'other',
        beginnerFriendly: true,
        notes: null,
        sourceUrl: testUrl,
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
      const mockResult = {
        reviewStatus: 'draft',
        saved: true,
        record: mockRecord,
      };

      pageFetcherService.fetchHtml.mockResolvedValue(mockHtml);
      pageCleanerService.cleanToMarkdown.mockReturnValue(mockMarkdown);
      llmExtractorService.extractFishSpecies.mockResolvedValue(mockRecord);
      reviewStoreService.saveDraft.mockResolvedValue(mockResult);

      const result = await service.extractFromUrl(testUrl);

      expect(result.record.sourceUrl).toBe(testUrl);
      expect(pageFetcherService.fetchHtml).toHaveBeenCalledWith(testUrl);
    });
  });
});