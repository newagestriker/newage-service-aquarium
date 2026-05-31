import { Injectable } from '@nestjs/common';
import { FishSpecies } from '../schemas/fish-species.schema';

@Injectable()
export class ReviewStoreService {
  async saveDraft(record: FishSpecies) {
    return {
      reviewStatus: 'draft',
      saved: true,
      record,
    };
  }
}