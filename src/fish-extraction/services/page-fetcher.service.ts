import { Injectable } from '@nestjs/common';

@Injectable()
export class PageFetcherService {
  async fetchHtml(url: string): Promise<string> {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'FishAgentBot/0.1',
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch URL: ${res.status}`);
    }

    return res.text();
  }
}