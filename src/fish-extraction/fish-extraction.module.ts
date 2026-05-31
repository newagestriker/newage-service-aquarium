// src/fish-extraction/fish-extraction.module.ts
import { Module } from '@nestjs/common';
import { FishExtractionController } from './fish-extraction.controller';
import { FishExtractionService } from './fish-extraction.service';
import { PageFetcherService } from './services/page-fetcher.service';
import { PageCleanerService } from './services/page-cleaner.service';
import { LlmExtractorService } from './services/llm-extractor.service';
import { ReviewStoreService } from './services/review-store.service';

@Module({
  controllers: [FishExtractionController],
  providers: [
    FishExtractionService,
    PageFetcherService,
    PageCleanerService,
    LlmExtractorService,
    ReviewStoreService,
  ],
})
export class FishExtractionModule {}