import { Injectable } from '@nestjs/common';
import { JSDOM } from 'jsdom';
import { Readability } from '@mozilla/readability';
import TurndownService from 'turndown';

@Injectable()
export class PageCleanerService {
  cleanToMarkdown(html: string, url: string): string {
    const dom = new JSDOM(html, { url });
    const reader = new Readability(dom.window.document);
    const article = reader.parse();

    if (!article?.content) {
      throw new Error('Could not extract main article content');
    }

    const turndown = new TurndownService();
    return turndown.turndown(article.content);
  }
}