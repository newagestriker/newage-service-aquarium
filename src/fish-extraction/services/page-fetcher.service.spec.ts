// src/fish-extraction/services/page-fetcher.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { PageFetcherService } from './page-fetcher.service';

describe('PageFetcherService', () => {
  let service: PageFetcherService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PageFetcherService],
    }).compile();

    service = module.get<PageFetcherService>(PageFetcherService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('fetchHtml', () => {
    const mockFetch = global.fetch;

    beforeEach(() => {
      global.fetch = jest.fn();
    });

    afterEach(() => {
      global.fetch = mockFetch;
    });

    it('should fetch HTML successfully', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        text: jest.fn().mockResolvedValue('<html><body>Test content</body></html>'),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      const result = await service.fetchHtml('https://example.com');

      expect(result).toBe('<html><body>Test content</body></html>');
      expect(global.fetch).toHaveBeenCalledWith('https://example.com', {
        headers: {
          'User-Agent': 'FishAgentBot/0.1',
        },
      });
    });

    it('should throw error on HTTP error response', async () => {
      const mockResponse = {
        ok: false,
        status: 404,
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      await expect(service.fetchHtml('https://example.com')).rejects.toThrow(
        'Failed to fetch URL: 404'
      );
    });

    it('should include correct User-Agent header', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        text: jest.fn().mockResolvedValue('<html></html>'),
      };

      (global.fetch as jest.Mock).mockResolvedValue(mockResponse);

      await service.fetchHtml('https://example.com');

      expect(global.fetch).toHaveBeenCalledWith('https://example.com', {
        headers: {
          'User-Agent': 'FishAgentBot/0.1',
        },
      });
    });
  });
});