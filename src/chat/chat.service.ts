import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { SessionManager } from './session-manager.service';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

@Injectable()
export class ChatService {
  private readonly serverUrl = process.env.SERVER_URL || 'http://localhost:8000';

  constructor(private readonly sessionManager: SessionManager) {}

  async sendMessage(message: string, userId: string): Promise<string> {
    try {
      const threadId = this.sessionManager.getThreadId(userId);

      const response = await axios.post(
        `${this.serverUrl}/api/query`,
        {
          query: message,
          thread_id: threadId,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.response;
    } catch (error) {
      console.error('Error sending message:', error);
      throw new Error('Failed to send message');
    }
  }

  async getChatHistory(threadId: string): Promise<ChatMessage[]> {
    try {
      const response = await axios.get(
        `${this.serverUrl}/api/history/${threadId}`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.messages;
    } catch (error) {
      console.error('Error fetching history:', error);
      return [];
    }
  }

  async getThreads(): Promise<string[]> {
    try {
      const response = await axios.get(
        `${this.serverUrl}/api/threads`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.thread_ids;
    } catch (error) {
      console.error('Error fetching threads:', error);
      return [];
    }
  }

  async createThread(): Promise<string> {
    try {
      const response = await axios.post(
        `${this.serverUrl}/api/threads`,
        {},
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.thread_id;
    } catch (error) {
      console.error('Error creating thread:', error);
      throw new Error('Failed to create thread');
    }
  }

  async clearHistory(userId: string): Promise<string> {
    const newThreadId = await this.createThread();
    this.sessionManager.setSession(userId, newThreadId);
    return newThreadId;
  }
}