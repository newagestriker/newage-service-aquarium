// src/fish-extraction/services/page-cleaner.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { PageCleanerService } from './page-cleaner.service';

describe('PageCleanerService', () => {
  let service: PageCleanerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PageCleanerService],
    }).compile();

    service = module.get<PageCleanerService>(PageCleanerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('cleanToMarkdown', () => {
    it('should convert HTML to markdown successfully', () => {
      const html = `
        <html>
          <head><title>Test Page</title></head>
          <body>
            <h1>Test Article</h1>
            <p>This is a test paragraph.</p>
            <ul>
              <li>Item 1</li>
              <li>Item 2</li>
            </ul>
          </body>
        </html>
      `;
      const url = 'https://example.com';

      const result = service.cleanToMarkdown(html, url);

      expect(result).toBeDefined();
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
      expect(result).toContain('# Test Article');
      expect(result).toContain('This is a test paragraph');
      expect(result).toContain('- Item 1');
      expect(result).toContain('- Item 2');
    });

    it('should throw error when Readability cannot extract content', () => {
      const html = '<html><body></body></html>';
      const url = 'https://example.com';

      expect(() => {
        service.cleanToMarkdown(html, url);
      }).toThrow('Could not extract main article content');
    });

    it('should handle HTML with no readable content', () => {
      const html = '<html><head><title>Empty</title></head><body><script>console.log("test");</script></body></html>';
      const url = 'https://example.com';

      expect(() => {
        service.cleanToMarkdown(html, url);
      }).toThrow('Could not extract main article content');
    });
  });
});