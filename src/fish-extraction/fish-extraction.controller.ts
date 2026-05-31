import { Body, Controller, Post } from '@nestjs/common';
import { FishExtractionService } from './fish-extraction.service';

@Controller('fish-extraction')
export class FishExtractionController {
  constructor(private readonly fishExtractionService: FishExtractionService) {}

  @Post('from-url')
  async extractFromUrl(@Body() body: { url: string; fishSpeciesName?: string }) {
    return this.fishExtractionService.extractFromUrl(body.url, body.fishSpeciesName);
  }
}