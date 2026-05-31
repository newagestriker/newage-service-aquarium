import { Injectable } from '@nestjs/common';
import { PageFetcherService } from './services/page-fetcher.service';
import { PageCleanerService } from './services/page-cleaner.service';
import { LlmExtractorService } from './services/llm-extractor.service';
import { ReviewStoreService } from './services/review-store.service';

@Injectable()
export class FishExtractionService {
  constructor(
    private readonly pageFetcher: PageFetcherService,
    private readonly pageCleaner: PageCleanerService,
    private readonly llmExtractor: LlmExtractorService,
    private readonly reviewStore: ReviewStoreService,
  ) {}

  async extractFromUrl(url: string, fishSpeciesName?: string) {
    const html = await this.pageFetcher.fetchHtml(url);
    const markdown = this.pageCleaner.cleanToMarkdown(html, url);
    const record = await this.llmExtractor.extractFishSpecies(markdown, url, fishSpeciesName);
    return this.reviewStore.saveDraft(record);
  }
}